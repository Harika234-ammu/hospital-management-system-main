import React, {useEffect,useState} from "react";
import axios from "axios";

const DoctorProfile = ({doctorId, token}) =>{
    const [doctor,setdoctor]=useState(null);
    const [formData, setFormData] = useState({
        hospital: "",
        fee: 0,
        experience: 0,
        rating: 0,
        bio: "",
        timings: "",
    });
    const [saving, setSaving] = useState(false);

    useEffect(()=>{
        const fetchProfile = async() =>{
            try{
               const res = await axios.get(`http://localhost:5000/doctor/profile/${doctorId}`, {
          headers: { Authorization: `Bearer ${token}` }
            }); 
            console.log("Profile data:", res.data); 
            setdoctor(res.data);
            setFormData({
            hospital: res.data.hospital || "",
            fee: res.data.fee || 0,
            experience: res.data.experience || 0,
            rating: res.data.rating || 0,
            bio: res.data.bio || "",
            timings: res.data.timings || "",
        });
            }catch(err){
                console.error("Error fetching doctor profile:", err);
            }
        };
        fetchProfile();
    },[doctorId,token]);

    const handleChange = (e)=>{
        const {name,value}=e.target;
        setFormData((prev)=>({...prev, [name]:value}));
    };
     
    const handleSave = async () => {
    setSaving(true);
    try {
      await axios.put(
        `http://localhost:5000/doctor/profile/${doctorId}`,
        formData,
        { headers: { Authorization: `Bearer ${token}` } }
      );
      alert("Profile updated successfully!");
    } catch (err) {
      console.error("Error updating profile:", err);
      alert("Failed to save changes");
    }
    setSaving(false);
  };

    if(!doctor) return <div>Loading Profile...</div>; 
    return(
        <div className="doctor-profile">
            <h2>👨‍⚕️ {doctor.fullname}</h2>
      <p><strong>Specialization:</strong> {doctor.specialization}</p>
      <p><strong>Qualification:</strong> {doctor.qualification}</p>

      <label>
        <strong>Hospital:</strong>
        <input type="text" name="hospital" value={formData.hospital} onChange={handleChange}/>
      </label>

      <label>
        <strong>Fee:</strong>
        <input type="number" name="fee" value={formData.fee} onChange={handleChange}/>
      </label>

      <label>
        <strong>Experience:</strong>
        <input type="number" name="experience" value={formData.experience} onChange={handleChange}
        />{" "}
        years
      </label>

      <label>
        <strong>Bio:</strong>
        <textarea name="bio" value={formData.bio} onChange={handleChange} />
      </label>

      <label>
        <strong>Timings:</strong>
        <input type="text" name="timings" value={formData.timings} onChange={handleChange}/>
      </label>

      <button onClick={handleSave} disabled={saving}>
        {saving ? "Saving..." : "Save Changes"}
      </button>
      
        </div>
    );
};

export default DoctorProfile;