import React, { useEffect, useState } from "react";
import axios from "axios";
import { QRCodeCanvas } from "qrcode.react";

function App() {
const isMobile = window.location.search.includes("mobile=true");
const localURL = "http://10.174.57.10:3000/?mobile=true";

const initialState = {
name: "",
age: "",
bloodGroup: "",
phone: "",
address: ""
};

const [submitted, setSubmitted] = useState(false);
const [form, setForm] = useState(initialState);
const [errors, setErrors] = useState({});
const [donors, setDonors] = useState([]);

const fetchDonors = async () => {
const res = await axios.get("http://10.174.57.10:5000/donors");
setDonors(res.data);
};

useEffect(() => {
fetchDonors();
}, []);

const handleChange = (e) => {
setForm({ ...form, [e.target.name]: e.target.value });
};

// ✅ VALIDATION
const validate = () => {
let err = {};


if (!form.name.trim()) err.name = "Name is required";

if (!form.age || form.age < 18 || form.age > 65)
  err.age = "Age must be between 18 and 65";

if (!form.bloodGroup) err.bloodGroup = "Select blood group";

if (!/^\d{10}$/.test(form.phone))
  err.phone = "Phone must be exactly 10 digits";

if (!form.address.trim()) err.address = "Address is required";

return err;


};

const handleSubmit = async (e) => {
e.preventDefault();


const validationErrors = validate();
if (Object.keys(validationErrors).length > 0) {
  setErrors(validationErrors);
  return;
}

try {
  await axios.post("http://10.174.57.10:5000/add-donor", form);

  setForm(initialState);
  setErrors({});
  setSubmitted(true);
  fetchDonors();
} catch (err) {
  alert("Error saving donor");
}


};

const exportCSV = () => {
const headers = ["Name,Age,Blood Group,Phone,Address"];
const rows = donors.map(d =>
`${d.name},${d.age},${d.bloodGroup},${d.phone},${d.address}`
);
const csv = [...headers, ...rows].join("\n");

```
const blob = new Blob([csv], { type: "text/csv" });
const url = window.URL.createObjectURL(blob);

const a = document.createElement("a");
a.href = url;
a.download = "donors.csv";
a.click();
```

};

return ( <div className="min-h-screen bg-gradient-to-br from-red-500 to-red-900 p-5">


  <h1 className="text-white text-3xl font-bold text-center mb-5">
    🩸 Blood Donation Camp By Khushi Ek Pahal 🩸
  </h1>

  {isMobile ? (
    /* ✅ MOBILE VIEW */
    <div className="max-w-md mx-auto bg-white p-6 rounded-xl shadow-lg">

      <h2 className="text-xl font-semibold mb-4 text-red-600 text-center">
        Donor Entry
      </h2>

      {submitted ? (
        <div className="text-center">
          <h2 className="text-2xl font-bold text-green-600 mb-3">
            ✅ Thank You!
          </h2>
          <p>Your details submitted successfully.</p>

          <button
            onClick={() => setSubmitted(false)}
            className="mt-5 bg-red-500 text-white px-4 py-2 rounded"
          >
            Add Another
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex flex-col gap-3">

          <input className="border p-2 rounded" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
          {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

          <input className="border p-2 rounded" name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
          {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}

          <select className="border p-2 rounded" name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
            <option value="">Blood Group</option>
            <option>A+</option><option>B+</option><option>O+</option><option>AB+</option>
            <option>A-</option><option>B-</option><option>O-</option><option>AB-</option>
          </select>
          {errors.bloodGroup && <p className="text-red-500 text-sm">{errors.bloodGroup}</p>}

          <input
            className="border p-2 rounded"
            name="phone"
            placeholder="Phone"
            value={form.phone}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, "");
              setForm({ ...form, phone: value });
            }}
          />
          {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

          <input className="border p-2 rounded" name="address" placeholder="Address" value={form.address} onChange={handleChange} />
          {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

          <button className="bg-red-500 text-white p-2 rounded hover:bg-red-700">
            Submit
          </button>
        </form>
      )}
    </div>

  ) : (
    /* ✅ ADMIN VIEW */
    <div className="max-w-5xl mx-auto">

      {/* 🔥 QR CENTER FIX */}
      <div className="bg-white p-4 rounded-xl shadow-lg text-center mb-5 flex flex-col items-center justify-center">
        <h2 className="text-lg font-semibold text-red-600 mb-2">
          Scan QR to Add Donor
        </h2>

        <QRCodeCanvas value={localURL} size={180} />

        <p className="text-gray-600 text-sm mt-2">
          Open on mobile to enter details
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6">

        {/* FORM */}
        <div className="bg-white p-6 rounded-xl shadow-lg">
          <h2 className="text-xl font-semibold mb-4 text-red-600">
            Add Donor
          </h2>

          <form onSubmit={handleSubmit} className="flex flex-col gap-3">

            <input className="border p-2 rounded" name="name" placeholder="Full Name" value={form.name} onChange={handleChange} />
            {errors.name && <p className="text-red-500 text-sm">{errors.name}</p>}

            <input className="border p-2 rounded" name="age" type="number" placeholder="Age" value={form.age} onChange={handleChange} />
            {errors.age && <p className="text-red-500 text-sm">{errors.age}</p>}

            <select className="border p-2 rounded" name="bloodGroup" value={form.bloodGroup} onChange={handleChange}>
              <option value="">Blood Group</option>
              <option>A+</option><option>B+</option><option>O+</option><option>AB+</option>
              <option>A-</option><option>B-</option><option>O-</option><option>AB-</option>
            </select>
            {errors.bloodGroup && <p className="text-red-500 text-sm">{errors.bloodGroup}</p>}

            <input
              className="border p-2 rounded"
              name="phone"
              placeholder="Phone"
              value={form.phone}
              onChange={(e) => {
                const value = e.target.value.replace(/\D/g, "");
                setForm({ ...form, phone: value });
              }}
            />
            {errors.phone && <p className="text-red-500 text-sm">{errors.phone}</p>}

            <input className="border p-2 rounded" name="address" placeholder="Address" value={form.address} onChange={handleChange} />
            {errors.address && <p className="text-red-500 text-sm">{errors.address}</p>}

            <button className="bg-red-500 text-white p-2 rounded hover:bg-red-700">
              Submit
            </button>
          </form>
        </div>

        {/* TABLE */}
        <div className="bg-white p-6 rounded-xl shadow-lg overflow-auto">
          <div className="flex justify-between items-center mb-3">
            <h2 className="text-xl font-semibold text-red-600">Donor List</h2>
            <button onClick={exportCSV} className="bg-green-500 text-white px-3 py-1 rounded">
              Export CSV
            </button>
          </div>

          <table className="w-full border">
            <thead className="bg-red-100">
              <tr>
                <th className="border p-2">Name</th>
                <th className="border p-2">Age</th>
                <th className="border p-2">Blood</th>
                <th className="border p-2">Phone</th>
                <th className="border p-2">Address</th>
              </tr>
            </thead>
            <tbody>
              {donors.map((d, i) => (
                <tr key={i} className="text-center">
                  <td className="border p-2">{d.name}</td>
                  <td className="border p-2">{d.age}</td>
                  <td className="border p-2">{d.bloodGroup}</td>
                  <td className="border p-2">{d.phone}</td>
                  <td className="border p-2">{d.address}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  )}
</div>


);
}

export default App;


