import React, { useState } from "react";
import Footer from "./Footer";
import swal from 'sweetalert';



const Contact = () => {
 const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

 const submit=(e)=>{
     e.preventDefault()
    if (name == "" || email == "" || message == "") {
     swal("Error!", "please fill the form", "error");
    }
    else{
      const details = {
      name: name,
      email: email,
      message: message,
    }

    localStorage.setItem(email, JSON.stringify(details));

    swal("Succesfully Completed", "You clicked the button!", "success");

    setName("");
    setEmail("");
    setMessage("");
    }
  }




  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 text-white px-6 md:px-10 py-20">
       
        <h1 className="text-4xl md:text-5xl text-center font-bold text-red-500 mb-12">
          Contact Me
        </h1>

      
        <div className="max-w-4xl mx-auto bg-gray-900/50 border border-gray-800 rounded-2xl p-10 shadow-xl backdrop-blur-md">
          <p className="text-gray-300 text-center mb-10 text-lg">
            Have a project in mind or want to collaborate? <br />
            Feel free to reach out by filling the form below.
          </p>

          
          <form className="grid md:grid-cols-2 gap-6" onSubmit={submit}>
           
            <input
              type="text"
              name="name"
              
              onChange={e=>setName(e.target.value)} value={name||""}
              placeholder="Your Name"
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 outline-none"
             
            />

            <input
              type="email"
              name="email"
            
              onChange={e=>setEmail(e.target.value)} value={email||""}
              placeholder="Your Email"
              className="bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 outline-none"
            
            />
           
            <textarea
              name="message"
              rows="5"
             
              onChange={e=>setMessage(e.target.value)} value={message||""}
              placeholder="Your Message"
              className="md:col-span-2 bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:border-red-500 outline-none"
             
            ></textarea>

           
            <button
              type="submit"
              className="md:col-span-2 bg-red-600 hover:bg-red-700 transition px-6 py-3 rounded-lg font-medium text-lg"
            >
              Send Message
            </button>
          </form>

          
          <div className="text-center mt-10 text-gray-300">
            <p className="mt-2">📞 +91 8590561790</p>
            <p className="mt-1">✉ malikanighil@gmail.com</p>
            <p className="mt-1">📍 Kannur, Kerala</p>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
