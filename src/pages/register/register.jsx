import {useState} from "react";
import toast from "react-hot-toast";
import {Link, useNavigate} from "react-router";
import {baseUrl} from "../../constant";

const Register = ({setCount}) => {
  const [formData, setFormData] = useState({
    full_name: "",
    email: "",
    password: "",
  });

  const Navigate = useNavigate();

// august11 connecting tobackend
async function register(e){

  e.preventDefault();

const form =new FormData();
// herna parni 
  form.append("full_name", formData.full_name);  
  form.append("email", formData.email);  
  form.append("password", formData.password);
  
  var response=  await fetch(`${baseUrl}/auth/register.php`,{  //way of calling api
  method: "POST",
  body: form,
  })

  var data = await response.json();

  if(data.success){
    toast.success("Registration successful!");
    Navigate("/login");
  }
  else{
    toast.error(data.message || "Registration failed. Please try again.");
  }
} // <-- Close async function

  return (
    <>
      <div
        style={{
          textAlign: "center",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          height: "100vh",
        }}
      >
        <div
          style={{
            height: "100%",
            backgroundImage: "url(./assets/register-bg.jpg)",
            backgroundSize: "cover",
            backgroundPosition: "center",
            flex: 1,
          }}
        ></div>
        <div
          style={{
            flex: 1,
            display: "flex",
            height: "100%",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <form
            onSubmit={register}
            style={{
              display: "flex",
              maxWidth: "400px",
              width: "100%",
              height: "100%",
              alignItems: "start",
              flexDirection: "column",
              justifyContent: "center",
              gap: "10px",
            }}
          >
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "start",
                justifyContent: "center",
                gap: "5px",
              }}
            >
              <span
                style={{color: "#333", fontSize: "1.8em", fontWeight: "bold"}}
              >
                Register
              </span>
              <span style={{color: "#333", fontSize: "1.2em"}}>
                Enter your details to register
              </span>
            </div>
            <input
              required
              value={formData.full_name}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  full_name: e.target.value,
                })
              }
              className="input"
              type="text"
              placeholder="Enter your full name"
            />
            <input
              required
              className="input"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  email: e.target.value,
                })
              }
            />
            <input
              required
              className="input"
              type="password"
              placeholder="Enter your password"
              value={formData.password}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  password: e.target.value,
                })
              }
            />
            <button className="button" type="submit">
              Register
            </button>
            <span>
              Already have an account? <Link to="/login">Login</Link>
            </span>
          </form>
        </div>
      </div>
    </>
  );
}; // <-- Close component

export default Register;
