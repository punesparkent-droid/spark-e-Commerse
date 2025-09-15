import React, { useEffect, useState } from "react";
import { useAuthContext } from "../../contexts/AuthContext";
import { collection, addDoc, onSnapshot, doc, deleteDoc, updateDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../firebase";
import Papa from "papaparse";


export default function Inventory(){
  const { user } = useAuthContext();
  const [items, setItems] = useState([]);
  const [newItem, setNewItem] = useState({model:"", rate:""});

  useEffect(()=>{
    if(!user) return;
    const col = collection(db, "users", user.uid, "inventory");
    const unsub = onSnapshot(col, snap=>{
      setItems(snap.docs.map(d=>({id:d.id, ...d.data()})));
    });
    return ()=>unsub();
  },[user]);

  const addItem = async (e)=>{
    e.preventDefault();
    if(!newItem.model || !newItem.rate) return;
    await addDoc(collection(db,"users",user.uid,"inventory"), {
      model:newItem.model, rate: parseFloat(newItem.rate), createdAt: serverTimestamp()
    });
    setNewItem({model:"", rate:""});
  };

  const importCSV = (e)=>{
    const file = e.target.files[0];
    if(!file) return;
    Papa.parse(file, { header: true, complete: async (results)=> {
      for (let row of results.data){
        if(row.model && row.rate){
          await addDoc(collection(db,"users",user.uid,"inventory"), {
            model: row.model, rate: parseFloat(row.rate), createdAt: serverTimestamp()
          });
        }
      }
    }});
  };

  const importExcel = (e)=>{
    const file = e.target.files[0]; if(!file) return;
    const reader = new FileReader();
    reader.onload = async (evt)=>{
      const wb = XLSX.read(evt.target.result, { type:'binary' });
      const ws = wb.Sheets[wb.SheetNames[0]];
      const data = XLSX.utils.sheet_to_json(ws);
      for (let r of data){
        if(r.model && r.rate){
          await addDoc(collection(db,"users",user.uid,"inventory"), {
            model:r.model, rate: parseFloat(r.rate), createdAt: serverTimestamp()
          });
        }
      }
    };
    reader.readAsBinaryString(file);
  };

  return (
    <div>
      <h2 className="text-2xl font-bold mb-4">Inventory</h2>

      <form onSubmit={addItem} className="flex gap-3 mb-4">
        <input placeholder="Model number" value={newItem.model} onChange={e=>setNewItem({...newItem, model:e.target.value})} className="border p-2 rounded w-1/2" />
        <input placeholder="Rate" type="number" value={newItem.rate} onChange={e=>setNewItem({...newItem, rate:e.target.value})} className="border p-2 rounded w-1/4" />
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg">Add</button>
      </form>

      <div className="flex gap-6 mb-4">
        <div>
          <label className="block mb-1">Import CSV:</label>
          <input type="file" accept=".csv" onChange={importCSV} />
        </div>
        <div>
          <label className="block mb-1">Import Excel:</label>
          <input type="file" accept=".xlsx, .xls" onChange={importExcel} />
        </div>
      </div>

      <table className="w-full bg-white rounded shadow">
        <thead className="bg-gray-100">
          <tr><th className="p-2">Model</th><th className="p-2">Rate</th><th className="p-2">Actions</th></tr>
        </thead>
        <tbody>
          {items.map(it=>(
            <tr key={it.id}><td className="p-2 border">{it.model}</td>
              <td className="p-2 border">{it.rate}</td>
              <td className="p-2 border">—</td></tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
