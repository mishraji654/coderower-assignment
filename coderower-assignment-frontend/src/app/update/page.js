'use client';
import { useState } from 'react';

export default function UpdatePage() {
  const [configId, setConfigId] = useState('qwertyuiop');
  const [remark, setRemark] = useState('');
  const [msg, setMsg] = useState('');
  const [error, setError] = useState('');

  const handleUpdate = async (e) => {
    e.preventDefault();
    setMsg(''); setError('');
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/configurations/${encodeURIComponent(configId)}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ remark })
      });
      const data = await res.json().catch(()=> ({}));
      if (!res.ok) throw new Error(data.error || 'Update failed');
      setMsg(data.message || 'success');
      setRemark('');
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{fontSize:22, marginBottom:16}}>Update Remark</h2>
      <form onSubmit={handleUpdate} style={{display:'grid', gap:12, maxWidth:520}}>
        <input
          value={configId}
          onChange={(e)=>setConfigId(e.target.value)}
          placeholder="configId"
          style={{padding:'10px 12px', borderRadius:10, border:'1px solid #334155', background:'#0b1220', color:'#e2e8f0'}}
        />
        <textarea
          value={remark}
          onChange={(e)=>setRemark(e.target.value)}
          placeholder="Enter remark text"
          rows={5}
          style={{padding:'10px 12px', borderRadius:10, border:'1px solid #334155', background:'#0b1220', color:'#e2e8f0'}}
        />
        <button type="submit" style={{padding:'10px 16px', borderRadius:10, border:'1px solid #334155', background:'#1e293b', cursor:'pointer'}}>
          Submit
        </button>
      </form>

      {msg && <div style={{color:'#86efac', marginTop:12}}>Message: {msg}</div>}
      {error && <div style={{color:'#fca5a5', marginTop:12}}>Error: {error}</div>}
    </div>
  );
}
