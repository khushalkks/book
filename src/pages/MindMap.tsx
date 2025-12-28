import Layout from "../components/common/Layout"

export default function MindMap() {
  return (
    <Layout>
      <div className="bg-white p-6 rounded-xl shadow">
        <h2 className="text-xl font-semibold mb-3">
          Mind Map Generator
        </h2>

        <p className="text-gray-500">
          Generated mind map will appear here.
        </p>
      </div>
    </Layout>
  )
}
