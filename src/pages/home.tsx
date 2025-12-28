import Layout from "../components/common/Layout"

export default function Home() {
  return (
    <Layout>
      <div className="bg-white p-8 rounded-xl shadow">
        <h2 className="text-2xl font-semibold mb-3">
          Welcome to AI Smart Notebook
        </h2>

        <p className="text-gray-600">
          Upload your documents, ask AI questions, generate summaries,
          and create mind maps — all in one intelligent workspace.
        </p>
      </div>
    </Layout>
  )
}
