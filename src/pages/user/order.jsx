import React, { useEffect, useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';
import Navbar from '../../components/Navbar';
import sampleCars from '../../data/cars';

export default function Order() {
	const [selectedId, setSelectedId] = useState(null);
	const [selectedName, setSelectedName] = useState('');
	const [selectedPrice, setSelectedPrice] = useState('');

	useEffect(() => {
		const params = new URLSearchParams(window.location.search || '');
		const carId = params.get('carId');
		if (carId) {
			const id = Number(carId);
			setSelectedId(id);
			const found = sampleCars.find((c) => c.id === id);
			if (found) {
				setSelectedName(found.name);
				setSelectedPrice(found.price);
			}
		}
	}, []);

	useEffect(() => {
		if (selectedId == null && sampleCars.length > 0) {
			setSelectedId(sampleCars[0].id);
			setSelectedName(sampleCars[0].name);
			setSelectedPrice(sampleCars[0].price);
		}
	}, [selectedId]);

	return (
		<div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-teal-50 py-12">
			<Navbar
				onExplore={() => { window.history.pushState({}, '', '/listing'); window.dispatchEvent(new PopStateEvent('popstate')); }}
				onOrder={() => { window.history.pushState({}, '', '/order'); window.dispatchEvent(new PopStateEvent('popstate')); }}
				onHome={() => { window.history.pushState({}, '', '/'); window.dispatchEvent(new PopStateEvent('popstate')); }}
			/>
			<div className="max-w-3xl mx-auto px-4">
				<h1 className="text-5xl font-black mb-2 bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
					Reserve Your Vehicle
				</h1>
				<p className="text-gray-600 text-lg mb-8">Complete your order details below</p>

				<div className="bg-white rounded-2xl shadow-lg border border-gray-100 p-8">
					{/* Car Selection */}
					<label className="block mb-6">
						<span className="text-gray-900 font-bold text-lg">Select Vehicle</span>
						<select 
							className="mt-3 block w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
							value={selectedId ?? ''} 
							onChange={(e) => {
								const id = Number(e.target.value);
								setSelectedId(id);
								const found = sampleCars.find((c) => c.id === id);
								if (found) {
									setSelectedName(found.name);
									setSelectedPrice(found.price);
								}
							}}
						>
							{sampleCars.map((c) => (
								<option key={c.id} value={c.id}>{c.name} - {c.price}</option>
							))}
						</select>
					</label>

					{/* Selected Car Info with Image */}
					<div className="mb-8 grid grid-cols-1 md:grid-cols-2 gap-6">
						{/* Car Image */}
						<div className="relative h-64 rounded-lg overflow-hidden bg-gray-100 shadow-md">
							{selectedId && sampleCars.find(c => c.id === selectedId)?.img ? (
								<img
									src={sampleCars.find(c => c.id === selectedId).img}
									alt={selectedName}
									className="w-full h-full object-cover"
								/>
							) : (
								<div className="w-full h-full flex items-center justify-center text-gray-400">
									<span>Car image</span>
								</div>
							)}
						</div>

						{/* Car Details */}
						<div className="p-4 bg-gradient-to-r from-blue-50 to-teal-50 border-2 border-blue-200 rounded-lg flex flex-col justify-center">
							<p className="text-sm text-gray-600">Selected Vehicle</p>
							<p className="text-2xl font-black bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
								{selectedName}
							</p>
							<p className="text-lg font-bold text-gray-900 mt-2">{selectedPrice}</p>
							{selectedId && sampleCars.find(c => c.id === selectedId) && (
								<>
									<p className="text-sm text-gray-600 mt-4">
										<span className="font-semibold text-gray-900">Category: </span>
										{sampleCars.find(c => c.id === selectedId).category}
									</p>
									<p className="text-sm text-gray-600 mt-1">
										<span className="font-semibold text-gray-900">Stock: </span>
										{sampleCars.find(c => c.id === selectedId).qty} available
									</p>
								</>
							)}
						</div>
					</div>

					{/* Customer Info */}
					<div className="space-y-6">
						<label className="block">
							<span className="text-gray-900 font-bold">Full Name</span>
							<input 
								type="text"
								placeholder="John Doe"
								className="mt-2 block w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
							/>
						</label>

						<label className="block">
							<span className="text-gray-900 font-bold">Email Address</span>
							<input 
								type="email"
								placeholder="john@example.com"
								className="mt-2 block w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
							/>
						</label>

						<label className="block">
							<span className="text-gray-900 font-bold">Phone Number</span>
							<input 
								type="tel"
								placeholder="+1 (555) 123-4567"
								className="mt-2 block w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
							/>
						</label>

						<label className="block">
							<span className="text-gray-900 font-bold">Delivery Address</span>
							<textarea 
								placeholder="123 Main Street, City, State 12345"
								rows="3"
								className="mt-2 block w-full px-4 py-3 rounded-lg border-2 border-gray-200 focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all" 
							/>
						</label>
					</div>

					{/* Order Summary */}
					<div className="mt-8 pt-6 border-t-2 border-gray-200">
						<div className="flex justify-between items-center mb-4">
							<span className="text-gray-600">Vehicle Price</span>
							<span className="font-semibold text-gray-900">{selectedPrice}</span>
						</div>
						<div className="flex justify-between items-center mb-6">
							<span className="text-gray-600">Delivery</span>
							<span className="font-semibold text-gray-900">Free</span>
						</div>
						<div className="flex justify-between items-center pb-4 border-b-2 border-gray-200 mb-4">
							<span className="font-bold text-gray-900">Total</span>
							<span className="text-2xl font-black bg-gradient-to-r from-blue-600 to-teal-600 bg-clip-text text-transparent">
								{selectedPrice}
							</span>
						</div>
					</div>

					{/* Submit Button */}
					<div className="mt-8 flex gap-4">
						<PrimaryButton 
							label="Reserve Vehicle" 
							onClick={() => alert(`Order placed for ${selectedName}! ✅`)}
							className="flex-1"
						/>
						<button 
							onClick={() => { window.history.pushState({}, '', '/listing'); window.dispatchEvent(new PopStateEvent('popstate')); }}
							className="flex-1 px-6 py-3 rounded-lg border-2 border-gray-300 text-gray-900 hover:bg-gray-100 font-bold transition-all"
						>
							Continue Shopping
						</button>
					</div>
				</div>
			</div>
		</div>
	);
}
