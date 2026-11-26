import React from 'react'
import Link from 'next/link'

const NotFoundPage = () => {
  return (
    <div className="p-8 text-center max-w-md mx-auto">
        <h1 className="text-3xl font-bold text-red-600">404 Page Not Found</h1>
        <p className="mt-2 text-lg text-gray-700">Oops! The page you are looking for does not exist.</p>
        <Link href="/" className="mt-4 inline-block text-blue-600 hover:underline">Go back to Home</Link>
    </div>
  )
}

export default NotFoundPage
