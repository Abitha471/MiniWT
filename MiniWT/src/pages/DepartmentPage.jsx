import { useParams, useNavigate, Link } from 'react-router-dom';
import { departmentsData, facilitiesData } from '../data/facilitiesData';
import { getDepartmentById } from '../utils/validation';
import Navigation from '../components/Navigation';

export default function DepartmentPage() {
  const { deptId } = useParams();
  const navigate = useNavigate();

  // Check if user is logged in
  if (!localStorage.getItem('userEmail')) {
    navigate('/');
    return null;
  }

  const dept = getDepartmentById(departmentsData, parseInt(deptId));
  const facilities = facilitiesData[parseInt(deptId)] || [];

  if (!dept) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Department Not Found</h2>
          <Link to="/home" className="text-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  // Group facilities by type
  const groupedFacilities = {
    Lab: facilities.filter(f => f.type === 'Lab'),
    Classroom: facilities.filter(f => f.type === 'Classroom'),
    'Staff Room': facilities.filter(f => f.type === 'Staff Room'),
    'Meeting Room': facilities.filter(f => f.type === 'Meeting Room'),
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Header */}
        <div className="mb-8">
          <Link to="/home" className="text-primary hover:underline mb-4 inline-block">
            ← Back to Home
          </Link>
          <h1 className={`text-4xl font-bold ${dept.color} text-white p-6 rounded-lg`}>
            {dept.name} - {dept.fullName}
          </h1>
          <p className="text-gray-600 mt-4">{dept.description}</p>
        </div>

        {/* Facilities by Type */}
        <div className="space-y-12">
          {Object.entries(groupedFacilities).map(([type, items]) => (
            items.length > 0 && (
              <div key={type}>
                <h2 className="text-2xl font-bold text-gray-900 mb-6 flex items-center">
                  <span className={`w-2 h-8 ${dept.color} rounded mr-3`}></span>
                  {type} ({items.length})
                </h2>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {items.map((facility) => (
                    <Link
                      key={facility.id}
                      to={`/facility/${deptId}/${facility.id}`}
                      className="group"
                    >
                      <div className="bg-white rounded-lg shadow-md hover:shadow-xl hover:scale-105 transition duration-300 p-6 h-full cursor-pointer border-l-4 border-transparent hover:border-primary">
                        <h3 className="text-xl font-bold text-gray-900 mb-2 group-hover:text-primary transition">
                          {facility.name}
                        </h3>
                        <p className="text-gray-600 text-sm mb-3">{facility.description}</p>

                        <div className="space-y-2 mb-4">
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">Type:</span> {facility.type}
                          </p>
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">📍 Location:</span> {facility.address}
                          </p>
                          <p className="text-sm text-gray-700">
                            <span className="font-semibold">📞 Phone:</span> {facility.phone}
                          </p>
                        </div>

                        <div className="text-primary font-semibold group-hover:translate-x-2 transition transform">
                          View Details →
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )
          ))}
        </div>

        {/* No Facilities Message */}
        {facilities.length === 0 && (
          <div className="text-center py-12">
            <p className="text-gray-600 text-lg">No facilities found for this department.</p>
          </div>
        )}
      </div>
    </div>
  );
}
