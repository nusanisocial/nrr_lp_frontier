export default function ImageExample() {
  return (
    <div className="max-w-4xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-6">Image Reference Examples</h1>

      <div className="bg-white rounded-lg shadow-md p-6 mb-6">
        <h2 className="text-xl font-semibold mb-4">Correct Image Path Format</h2>
        <p className="text-gray-600 mb-4">
          All images should use relative paths with <code className="bg-gray-100 px-2 py-1 rounded">./filename.ext</code>
        </p>

        <div className="space-y-4">
          <div className="border border-gray-200 rounded p-4">
            <h3 className="font-medium mb-2">Hero Image Example</h3>
            <code className="text-sm bg-gray-50 p-2 block rounded">
              {'<img src="./platinum.webp" alt="Nissan Pathfinder Platinum" />'}
            </code>
          </div>

          <div className="border border-gray-200 rounded p-4">
            <h3 className="font-medium mb-2">Background Image Example</h3>
            <code className="text-sm bg-gray-50 p-2 block rounded">
              {'<div style={{ backgroundImage: "url(./RockCreek.jpg)" }}>'}
            </code>
          </div>

          <div className="border border-gray-200 rounded p-4">
            <h3 className="font-medium mb-2">Multiple Images Example</h3>
            <code className="text-sm bg-gray-50 p-2 block rounded whitespace-pre">
{`<img src="./sv.webp" alt="SV Trim" />
<img src="./sl.webp" alt="SL Trim" />
<img src="./platinum.webp" alt="Platinum Trim" />`}
            </code>
          </div>
        </div>
      </div>

      <div className="bg-blue-50 border border-blue-200 rounded-lg p-6">
        <h2 className="text-xl font-semibold mb-3 text-blue-900">Deployment Checklist</h2>
        <ol className="list-decimal list-inside space-y-2 text-blue-800">
          <li>Place all images in the <code className="bg-white px-2 py-1 rounded">public/</code> folder</li>
          <li>Reference images using <code className="bg-white px-2 py-1 rounded">./filename.ext</code></li>
          <li>Run <code className="bg-white px-2 py-1 rounded">npm run build</code></li>
          <li>Upload entire <code className="bg-white px-2 py-1 rounded">dist/</code> folder contents to your server</li>
          <li>Images will automatically be at the root level with index.html</li>
        </ol>
      </div>
    </div>
  );
}