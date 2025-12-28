import Layout from "../components/common/Layout"

export default function Upload() {
  return (
    <Layout>
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">
          Upload Document
        </h2>

        <input
          type="file"
          className="border p-3 rounded w-full"
        />
      </div>
    </Layout>
  )
}
