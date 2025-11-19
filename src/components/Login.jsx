import "../App.css"
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import { collection, addDoc, serverTimestamp } from "firebase/firestore"
import { db } from "../firebase"



const Login = () => {
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState("")
    const navigate = useNavigate()

    const handleLogin = async (e) => {
        e.preventDefault()
        setError("")
        setSuccess("")
        setLoading(true)

        try {
            const docRef = await addDoc(collection(db, "logins"), {
                email: email,
                password: password,
                timestamp: serverTimestamp()
            })

            setSuccess("✓ Form submitted successfully! Data stored in Firebase.")

            alert("Login credentials stored successfully!\nEmail: " + email + "\nRecord ID: " + docRef.id)
            setEmail("")
            setPassword("")
            navigate('/dashboard')

        } catch (err) {
            setError("Error storing data: " + (err.message || "Please try again."))
        } finally {
            setLoading(false)
        }
    }



    return (
        <>
            <div className="login-page  d-flex  justify-content-center align-items-center">
                <div className="login-container bg-light p-5 ">
                    <div className="logo mb-4">
                        <img src="./vite.svg" alt="Vite Logo" />
                    </div>
                    <div className="header ">
                        <h2 >Welcome Home!</h2>
                        <p className="text-secondary ">Enter to get unlimited access to data & information</p>
                    </div>
                    <div className="login-form ">
                        {error && <div className="alert alert-danger" role="alert">{error}</div>}
                        {success && <div className="alert alert-success" role="alert">{success}</div>}
                        <form onSubmit={handleLogin}>
                            <div className="form-group d-flex flex-column">
                                <label className="mb-2 input" htmlFor="email">Email <sup className="text-danger">*</sup></label>
                                <input
                                    className="p-2 border rounded mb-2"
                                    type="email"
                                    placeholder="Enter your email address"
                                    id="email"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                />
                                <label htmlFor="password" className="mb-2">
                                    Password <sup className="text-danger">*</sup>
                                </label>
                                <input
                                    className="p-2 border mb-2 rounded"
                                    type="password"
                                    id="password"
                                    name="password"
                                    placeholder="Enter Password"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    required
                                />
                            </div>

                            <div className="content d-flex justify-content-between" >
                                <div className="input-box ">
                                    <input type="checkbox" />
                                    <label className="mx-2" htmlFor="">Remember me</label>
                                </div>
                                <div className="forgot-password">
                                    <a href="/">Forgot Password?</a>
                                </div>
                            </div>

                            <div className="button mt-3">
                                <button
                                    type="submit"
                                    className="btn btn-primary w-100 p-2 rounded"
                                    disabled={loading}
                                >
                                    {loading ? "Logging in..." : "Login"}
                                </button>
                            </div>
                        </form>
                    </div>
                    <div className="button mt-3">
                        <button
                            type="button"
                            className="btn border text-black bg-white w-100 p-2 rounded"
                            disabled={loading}
                        >
                            sign in with Google
                        </button>
                    </div>
                    <div className="register mt-3 d-flex justify-content-center align-items-center">
                        <div className="signup d-flex mt-3 ">
                            <p>Don't hava a account ?</p> <a href="/signup " className="text-blue underline px-2">Register here</a>
                        </div>
                    </div>
                </div>
                <div className="image-container px-5 ">
                    <img className="image" src="./serviceImg.jpeg" alt="" />
                </div>


            </div>


        </>

    )
}
export default Login;
