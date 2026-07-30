import React, { useEffect, useState } from "react";
import axios from "axios";

const ContectList = ({ contects, setcontects }) => {
  const [loading, setloading] = useState(true);
  const [filter, setfilter] = useState("");
  const [search, setsearch] = useState("");

  useEffect(() => {
    const fetchContect = async () => {
      try {
        setloading(true);

        const query = `?status=${filter}&search=${search}`;
        const res = await axios.get(`http://localhost:5000/contects${query}`);

        setcontects(res.data);

        // Optional loading delay
        await new Promise((resolve) => setTimeout(resolve, 1000))} 
        catch (err) {console.log(err)} 
        finally {setloading(false);}
    };

    fetchContect();
  }, [filter, search, setcontects]);

    const handleChange = async (id, status) => {
        try {
            await axios.put(`http://localhost:5000/contects/${id}`, {status,} );

            setcontects((prev) =>
            prev.map((c) => c._id === id ? { ...c, status } : c ))} 
            catch (error) {
            console.log(error);
        }
    };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://localhost:5000/contects/${id}`);

      setcontects((prev) => prev.filter((c) => c._id !== id));
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <>
      <div className="flex gap-10 mb-8">
        <select
          className="p-2 rounded bg-[#00277a] text-white cursor-pointer outline-0"
          value={filter}
          onChange={(e) => setfilter(e.target.value)}
        >
          <option value="">All Status</option>
          <option value="Interested">Interested</option>
          <option value="Follow-up">Follow-up</option>
          <option value="Closed">Closed</option>
        </select>

        <input
          type="text" 
          placeholder="Name or Company"
          className="p-3 rounded w-full bg-[#eff4ff] outline-0"
          value={search}
          onChange={(e) => setsearch(e.target.value)}
        />
      </div>

      {loading ? (
        <div className="w-full h-[450px] flex flex-col items-center justify-center gap-4">
          <img src="/loading-svgrepo-com.svg" alt="loading" width={60} height={60}/>
          <p className="text-[#00277a] text-2xl font-semibold">Loading...</p>
        </div>
      ) : contects.length === 0 ? (
        <div className="w-full h-[450px] bg-[#eff4ff] flex flex-col items-center justify-center rounded p-20 gap-4">
          <img src="/not-founded.png" alt="not found" width={60} height={60}/>
          <p className="text-[#00277a] text-2xl font-semibold"> No Contacts Found</p>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-10 mt-10">
          {contects.map((c) => (
            <div key={c._id}>
              <div className="bg-[#eff4ff] shadow-md rounded p-4 hover:shadow-lg transition">
                
                <div className="flex justify-between items-center mb-5">
                  <h3 className="font-bold text-2xl text-[#00277a]">{c.name}</h3>
                  <p className="text-[#00277a] px-4 py-2 rounded bg-[#d3e6ff] font-medium">{c.company}</p>
                </div>

                <div className="border rounded p-3 space-y-2">
                  <p>📧 {c.email}</p>
                  <p>📞 {c.number}</p>
                </div>

                <div className="flex justify-between items-center mt-4">
                  <select
                    className="p-2 rounded shadow outline-0"
                    value={c.status}
                    onChange={(e)=>handleChange(c._id , e.target.value)}
                  >
                    <option value="Interested">Interested</option>
                    <option value="Follow-up">Follow-up</option>
                    <option value="Closed">Closed</option>
                  </select>

                  <button
                    onClick={() => handleDelete(c._id)}
                    className="bg-red-500 text-white px-3 py-2 rounded hover:bg-red-700"
                  >
                    Delete
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
};

export default ContectList;