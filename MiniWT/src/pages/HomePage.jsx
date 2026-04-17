import { useState, useMemo, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { departmentsData } from '../data/facilitiesData';
import Navigation from '../components/Navigation';

export default function HomePage() {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState('');

  // ✅ FIXED: move redirect into useEffect
  useEffect(() => {
    const userEmail = localStorage.getItem('userEmail');
    if (!userEmail) {
      navigate('/');
    }
  }, [navigate]);

  // Filter departments
  const filteredDepartments = useMemo(() => {
    return departmentsData.filter(dept =>
      dept.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dept.fullName.toLowerCase().includes(searchTerm.toLowerCase())
    );
  }, [searchTerm]);

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">

        {/* Header */}
        <div className="mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Welcome to Campus
          </h1>
          <p className="text-xl text-gray-600">
            Explore departments and facilities
          </p>
        </div>

        {/* Search */}
        <div className="mb-8">
          <input
            type="text"
            placeholder="Search departments..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full px-6 py-3 border rounded-lg"
          />
        </div>

        {/* Departments */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredDepartments.length > 0 ? (
            filteredDepartments.map((dept) => (
              <Link key={dept.id} to={`/department/${dept.id}`}>
                <div className="bg-blue-500 text-white p-6 rounded-lg shadow hover:scale-105 transition">
                  <h3 className="text-2xl font-bold">{dept.name}</h3>
                  <p>{dept.fullName}</p>
                </div>
              </Link>
            ))
          ) : (
            <p>No departments found</p>
          )}
        </div>

      </div>
    </div>
  );
}