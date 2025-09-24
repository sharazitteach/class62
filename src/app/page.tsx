import React from 'react'

const page = () => {
  return (
    <div>
      <main className="min-h-screen bg-slate-50">
<header className="bg-white py-4 shadow">
<div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
<div className="font-semibold">ProSupply</div>
<div className="hidden md:flex gap-6">Products • Solutions • Contact</div>
</div>
</header>


<section className="max-w-7xl mx-auto px-6 py-12 grid md:grid-cols-3 gap-6">
<div className="md:col-span-2 bg-white p-6 rounded-lg shadow">
<h2 className="text-2xl font-bold">Industrial-grade components, delivered</h2>
<p className="mt-3 text-gray-600">Supply chain support for enterprises and resellers.</p>
<div className="mt-6 grid sm:grid-cols-2 gap-4">
<div className="p-4 border rounded">Bulk Sensors</div>
<div className="p-4 border rounded">Control Boards</div>
</div>
</div>


<aside className="bg-white p-6 rounded-lg shadow">
<h4 className="font-semibold">Request a Quote</h4>
<p className="text-sm text-gray-500 mt-2">Fast response for B2B orders.</p>
<button className="mt-4 px-4 py-2 bg-blue-600 text-white rounded">Get Quote</button>
</aside>
</section>


<footer className="mt-12 bg-white border-t py-6">
<div className="max-w-7xl mx-auto px-6 text-sm text-gray-600">© ProSupply</div>
</footer>
</main>
    </div>
  )
}

export default page
