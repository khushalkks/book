import Layout from "../components/common/Layout"

export default function Login() {
  return (
    <Layout>
      <div className="bg-white w-96 p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-4">Login</h2>

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded mb-3"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded mb-4"
        />

        <button className="w-full bg-indigo-600 text-white py-2 rounded">
          Login
        </button>
      </div>
    </Layout>
  )
}
