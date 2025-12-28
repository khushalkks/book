import Layout from "../components/common/Layout"

export default function Notebook() {
  return (
    <Layout>
      <h2 className="text-xl font-semibold mb-4">Notebook Workspace</h2>

      <div className="grid grid-cols-3 gap-4">

        <div className="bg-white border rounded-lg p-4">
          <h3 className="font-medium mb-2">Upload & Files</h3>
          <p className="text-gray-500 text-sm">
            Upload documents and see loaded files here.
          </p>
        </div>

        <div className="bg-white border rounded-lg p-4 col-span-2">
          <h3 className="font-medium mb-2">Notes & AI Results</h3>
          <textarea
            placeholder="Your notes / AI summaries will appear here..."
            className="w-full h-80 p-3 border rounded-lg"
          />
        </div>

      </div>
    </Layout>
  )
}
