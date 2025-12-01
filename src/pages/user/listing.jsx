import React, { useMemo, useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';
import CarCard from '../../components/CarCard';
import Navbar from '../../components/Navbar';
import sampleCars from '../../data/cars';

export default function Listing() {
	const [query, setQuery] = useState('');
	const [category, setCategory] = useState('All');
	const [pageSize, setPageSize] = useState(9);
	const [page, setPage] = useState(1);

	const categories = ['All', 'Electric', 'Luxury', 'Performance', 'Sport', 'Supercar', 'Sports', 'SUV', 'Hypercar'];

	const filtered = useMemo(() => {
		const q = query.trim().toLowerCase();
		return sampleCars.filter((c) => {
			if (q && !c.name.toLowerCase().includes(q)) return false;
			if (category !== 'All' && c.category !== category) return false;
			return true;
		});
	}, [query, category]);

	const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize));
	const paged = useMemo(() => {
		const start = (page - 1) * pageSize;
		return filtered.slice(start, start + pageSize);
	}, [filtered, page, pageSize]);

	const gotoPage = (p) => setPage(Math.min(Math.max(1, p), totalPages));

	return (
		<div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-teal-50 pb-12">
			<Navbar
				onExplore={() => { window.history.pushState({}, '', '/listing'); window.dispatchEvent(new PopStateEvent('popstate')); }}
				onOrder={() => { window.history.pushState({}, '', '/order'); window.dispatchEvent(new PopStateEvent('popstate')); }}
				onHome={() => { window.history.pushState({}, '', '/'); window.dispatchEvent(new PopStateEvent('popstate')); }}
			/>

			{/* Hero Section */}
			<div className="relative overflow-hidden pt-12 pb-8 px-4">
				<div className="max-w-7xl mx-auto">
					<div className="flex flex-col items-start justify-between">
						<div className="mb-8">
							<h1 className="text-5xl md:text-6xl font-black bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent mb-3">
								Browse Our Collection
							</h1>
							<p className="text-xl text-gray-600 max-w-2xl">
								Explore our exclusive selection of premium vehicles. Find the perfect car that matches your style and needs.
							</p>
						</div>
					</div>
				</div>

				{/* Decorative elements */}
				<div className="absolute top-20 right-10 w-40 h-40 bg-blue-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
				<div className="absolute bottom-0 left-20 w-40 h-40 bg-teal-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse"></div>
			</div>

			<div className="max-w-7xl mx-auto px-4">
				{/* Search & Filter Bar */}
				<div className="bg-white rounded-2xl shadow-md border border-gray-100 p-6 mb-8 backdrop-blur-sm">
					<div className="flex flex-col lg:flex-row lg:items-end gap-5">
						{/* Search Input */}
						<div className="flex-1">
							<label className="block text-gray-700 text-sm font-semibold mb-2">🔍 Search Cars</label>
							<input
								placeholder="Search by model name..."
								className="w-full bg-gray-50 border-2 border-gray-200 rounded-xl px-5 py-3 text-gray-900 placeholder-gray-400 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
								value={query}
								onChange={(e) => { setQuery(e.target.value); setPage(1); }}
							/>
						</div>

						{/* Results count */}
						<div className="text-sm text-gray-600 font-medium">
							<span className="text-blue-600 font-bold">{filtered.length}</span> cars found
						</div>
					</div>

					{/* Category Pills */}
					<div className="mt-5 flex flex-wrap gap-2">
						<label className="text-sm font-semibold text-gray-700 block w-full mb-2">🚗 Car Types</label>
						{categories.map(cat => (
							<button
								key={cat}
								onClick={() => { setCategory(cat); setPage(1); }}
							className={`px-4 py-2 rounded-full text-sm font-medium transition-all ${
								category === cat
									? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg'
									: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
							}`}
							>
								{cat}
							</button>
						))}
					</div>
				</div>

				{/* Cars Grid */}
				{paged.length > 0 ? (
					<>
						<div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
							{paged.map((c) => (
								<CarCard
									key={c.id}
									image={c.img}
									name={c.name}
									quantity={c.qty}
									price={c.price}
									category={c.category}
									onClick={() => {
										const url = `/order?carId=${encodeURIComponent(c.id)}`;
										window.history.pushState({}, '', url);
										window.dispatchEvent(new PopStateEvent('popstate'));
									}}
								/>
							))}
						</div>

						{/* Pagination */}
						<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-6 mt-12 pt-8 border-t-2 border-gray-200">
							<div className="text-gray-700 font-medium">
								Page <span className="text-blue-600 font-bold">{page}</span> of <span className="text-blue-600 font-bold">{totalPages}</span>
							</div>

							<div className="flex items-center gap-2">
								<button 
									className="px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium" 
									onClick={() => gotoPage(page - 1)} 
									disabled={page === 1}
								>
									← Previous
								</button>

								{Array.from({ length: Math.min(5, totalPages) }).map((_, i) => {
									let pageNum = i + 1;
									if (totalPages > 5 && page > 3) {
										pageNum = page - 2 + i;
									}
									if (pageNum > totalPages) return null;
									return (
										<button 
											key={pageNum} 
											onClick={() => gotoPage(pageNum)} 
											className={`px-3 py-2 rounded-lg font-semibold transition-all ${
												page === pageNum 
													? 'bg-gradient-to-r from-blue-600 to-teal-600 text-white shadow-lg' 
													: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
											}`}
										>
											{pageNum}
										</button>
									);
								})}

								<button 
									className="px-4 py-2 rounded-lg border-2 border-gray-300 text-gray-700 hover:bg-gray-100 disabled:opacity-40 disabled:cursor-not-allowed transition-all font-medium" 
									onClick={() => gotoPage(page + 1)} 
									disabled={page === totalPages}
								>
									Next →
								</button>
							</div>
						</div>
					</>
				) : (
					<div className="text-center py-20">
						<div className="text-7xl mb-4">🚗</div>
						<h3 className="text-2xl font-bold text-gray-800 mb-2">No Cars Found</h3>
						<p className="text-gray-600">Try adjusting your search or filters</p>
					</div>
				)}
			</div>
		</div>
	);
}
