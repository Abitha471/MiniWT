import { useParams, useNavigate, Link } from 'react-router-dom';
import { departmentsData, facilitiesData } from '../data/facilitiesData';
import { getFacilityById, getDepartmentById } from '../utils/validation';
import Navigation from '../components/Navigation';

export default function FacilityDetailsPage() {
  const { deptId, facilityId } = useParams();
  const navigate = useNavigate();

  // Check if user is logged in
  if (!localStorage.getItem('userEmail')) {
    navigate('/');
    return null;
  }

  const dept = getDepartmentById(departmentsData, parseInt(deptId));
  const facility = getFacilityById(facilitiesData, parseInt(deptId), parseInt(facilityId));

  if (!facility || !dept) {
    return (
      <div className="min-h-screen bg-gray-50">
        <Navigation />
        <div className="max-w-7xl mx-auto px-4 py-12 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Facility Not Found</h2>
          <Link to="/home" className="text-primary hover:underline">
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Navigation />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Navigation */}
        <div className="mb-8">
          <Link
            to={`/department/${deptId}`}
            className="text-primary hover:underline inline-block"
          >
            ← Back to {dept.name} Department
          </Link>
        </div>

        {/* Main Content */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Details */}
          <div className="lg:col-span-2">
            {/* Header Card */}
            <div className={`${dept.color} text-white rounded-lg p-8 mb-8`}>
              <h1 className="text-4xl font-bold mb-2">{facility.name}</h1>
              <p className="text-lg opacity-90 mb-4">{facility.description}</p>
              <div className="inline-block px-4 py-2 bg-white bg-opacity-20 rounded-full">
                {facility.type}
              </div>
            </div>

            {/* Information Section */}
            <div className="bg-white rounded-lg shadow-lg p-8 space-y-6">
              {/* Contact Information */}
              <div className="border-b pb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Contact Information</h2>
                <div className="space-y-3">
                  <div className="flex items-start">
                    {/* <span className="text-2xl mr-3">📞</span> */}
                    <div>
                      <p className="text-sm text-gray-600">Phone Number</p>
                      <a
                        href={`tel:${facility.phone}`}
                        className="text-lg font-semibold text-primary hover:underline"
                      >
                        {facility.phone}
                      </a>
                    </div>
                  </div>
                  <div className="flex items-start">
                    {/* <span className="text-2xl mr-3">📍</span> */}
                    <div>
                      <p className="text-sm text-gray-600">Location</p>
                      <p className="text-lg font-semibold text-gray-900">{facility.address}</p>
                      <p className="text-sm text-gray-600 mt-1">
                        Coordinates: {facility.lat}, {facility.lng}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Type Information */}
              <div className="border-b pb-6">
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Facility Type</h2>
                <div className="flex items-center space-x-3">
                  <div className={`${dept.color} text-white px-4 py-2 rounded-lg font-semibold`}>
                    {facility.type}
                  </div>
                  <p className="text-gray-600">
                    {facility.type === 'Lab'
                      ? 'Equipped laboratory with modern equipment and technology'
                      : facility.type === 'Classroom'
                      ? 'Learning classroom with standard facilities'
                      : facility.type === 'Staff Room'
                      ? 'Faculty and staff workspace'
                      : 'Meeting and conference facility'}
                  </p>
                </div>
              </div>

              {/* Department Information */}
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">Department</h2>
                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-primary">
                  <p className="text-lg font-semibold text-gray-900">{dept.name}</p>
                  <p className="text-gray-600">{dept.fullName}</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column - Map and Directions */}
          <div className="lg:col-span-1">
            {/* Map Preview */}
            <div className="bg-white rounded-lg shadow-lg p-4 sticky top-4">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Location Map</h3>

              {/* Static Map Preview */}
              <div className="mb-4 rounded-lg overflow-hidden bg-gray-200 h-64 flex items-center justify-center">
                <div className="text-center">
                  {/* <span className="text-4xl">📍</span> */}
                  <p className="text-gray-600 mt-2 text-sm">
                    {facility.name}
                  </p>
                  {/* <p className="text-gray-500 text-xs mt-1"> */}
                    {/* Click buttons below to view on map */}
                  {/* </p> */}
                </div>
              </div>

              {/* Additional Info */}
              <div className="mt-6 pt-6 border-t border-gray-200">
                <h4 className="font-bold text-gray-900 mb-3">Quick Info</h4>
                <div className="space-y-2 text-sm text-gray-600">
                  <p>
                    <span className="font-semibold">Department:</span> {dept.name}
                  </p>
                  <p>
                    <span className="font-semibold">Building:</span> {facility.address.split(',')[0]}
                  </p>
                  <p>
                    <span className="font-semibold">Status:</span>{' '}
                    <span className="text-green-600 font-semibold">Open</span>
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
