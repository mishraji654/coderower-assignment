'use client';
import { useState } from 'react';

export default function FetchPage() {
  const [configId, setConfigId] = useState('qwertyuiop');
  const [matrix, setMatrix] = useState(null);
  const [error, setError] = useState('');

  const handleFetch = async (e) => {
    e.preventDefault();
    setError('');
    setMatrix(null);
    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_BACKEND_URL}/api/configurations/${encodeURIComponent(configId)}`);
      if (!res.ok) {
        const body = await res.json().catch(()=> ({}));
        throw new Error(body.error || 'Fetch failed');
      }
      const data = await res.json(); // should be 2D array
      setMatrix(data);
    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div>
      <h2 style={{fontSize:22, marginBottom:16}}>Fetch Matrix</h2>
      <form onSubmit={handleFetch} style={{display:'flex', gap:12, marginBottom:16}}>
        <input
          value={configId}
          onChange={(e)=>setConfigId(e.target.value)}
          placeholder="Enter configId"
          style={{padding:'10px 12px', borderRadius:10, border:'1px solid #334155', background:'#0b1220', color:'#e2e8f0'}}
        />
        <button type="submit" style={{padding:'10px 16px', borderRadius:10, border:'1px solid #334155', background:'#1e293b', cursor:'pointer'}}>
          Submit
        </button>
      </form>

      {error && <div style={{color:'#fca5a5'}}>Error: {error}</div>}

      {Array.isArray(matrix) && (
        <div style={{overflowX:'auto', border:'1px solid #334155', borderRadius:12}}>
          <table style={{width:'100%', borderCollapse:'collapse'}}>
            <tbody>
              {matrix.map((row, rIdx)=>(
                <tr key={rIdx}>
                  {row.map((cell, cIdx)=>(
                    <td key={cIdx} style={{border:'1px solid #334155', padding:'10px 12px'}}>{cell}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
