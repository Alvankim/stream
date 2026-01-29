export default function Home() {
  return (
 <div className="bg-yellow-200 h-screen flex flex-col justify-center items-center">
    <form action="" className="bg-white p-6 rounded shadow-md">
        <h1>Register Page</h1>
        <input type="text" placeholder="Username" />
        <input type="email" placeholder="Email" />
        <input type="password" placeholder="Password" />
        <button type="submit">Register</button>
    </form>
 </div>
   
  );
}