import React, { useState, useEffect } from 'react';
import axios from 'axios';

const VacancyList = () => {
  const [vacancies, setVacancies] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [editingVacancy, setEditingVacancy] = useState(null);
  const [editForm, setEditForm] = useState({
    title: '',
    description: '',
    company: '',
    location: '',
  });

  useEffect(() => {
    fetchVacancies();
  }, []);

  const fetchVacancies = async () => {
    try {
      setLoading(true);
      const response = await axios.get('http://localhost:6000/api/vacancies');
      setVacancies(response.data.data);
      setError('');
    } catch (error) {
      setError('Error fetching vacancies');
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this vacancy?')) return;

    try {
      await axios.delete(`http://localhost:6000/api/vacancies/${id}`);
      setVacancies(vacancies.filter(vacancy => vacancy._id !== id));
    } catch (error) {
      setError('Error deleting vacancy');
    }
  };

  const handleEdit = (vacancy) => {
    setEditingVacancy(vacancy._id);
    setEditForm({
      title: vacancy.title,
      description: vacancy.description,
      company: vacancy.company,
      location: vacancy.location,
    });
  };

  const handleEditChange = (e) => {
    const { name, value } = e.target;
    setEditForm(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = async (id) => {
    try {
      const response = await axios.put(`http://localhost:6000/api/vacancies/${id}`, editForm);
      setVacancies(vacancies.map(vacancy =>
        vacancy._id === id ? response.data.data : vacancy
      ));
      setEditingVacancy(null);
      setEditForm({ title: '', description: '', company: '', location: '' });
    } catch (error) {
      setError('Error updating vacancy');
    }
  };

  const handleCancelEdit = () => {
    setEditingVacancy(null);
    setEditForm({ title: '', description: '', company: '', location: '' });
  };

  if (loading) {
    return (
      <div className="text-center py-8">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500 mx-auto"></div>
        <p className="mt-2 text-gray-600">Loading vacancies...</p>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto bg-white p-6 rounded-lg shadow-md">
      <h2 className="text-2xl font-bold mb-4 text-center">Vacancies List</h2>

      {error && (
        <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded">
          {error}
        </div>
      )}

      {vacancies.length === 0 ? (
        <p className="text-center text-gray-500 py-8">No vacancies found</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="min-w-full table-auto">
            <thead>
              <tr className="bg-gray-50">
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Title
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Company
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Location
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Posted Date
                </th>
                <th className="px-4 py-2 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {vacancies.map((vacancy) => (
                <tr key={vacancy._id}>
                  <td className="px-4 py-2">
                    {editingVacancy === vacancy._id ? (
                      <input
                        type="text"
                        name="title"
                        value={editForm.title}
                        onChange={handleEditChange}
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                      />
                    ) : (
                      <div>
                        <div className="font-medium text-gray-900">{vacancy.title}</div>
                        <div className="text-sm text-gray-500 truncate max-w-xs">
                          {vacancy.description}
                        </div>
                      </div>
                    )}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    {editingVacancy === vacancy._id ? (
                      <input
                        type="text"
                        name="company"
                        value={editForm.company}
                        onChange={handleEditChange}
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                      />
                    ) : (
                      vacancy.company
                    )}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap">
                    {editingVacancy === vacancy._id ? (
                      <input
                        type="text"
                        name="location"
                        value={editForm.location}
                        onChange={handleEditChange}
                        className="w-full px-2 py-1 border border-gray-300 rounded"
                      />
                    ) : (
                      vacancy.location
                    )}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm text-gray-500">
                    {new Date(vacancy.postedDate).toLocaleDateString()}
                  </td>
                  <td className="px-4 py-2 whitespace-nowrap text-sm font-medium">
                    {editingVacancy === vacancy._id ? (
                      <div className="space-x-2">
                        <button
                          onClick={() => handleUpdate(vacancy._id)}
                          className="text-green-600 hover:text-green-900"
                        >
                          Save
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="text-gray-600 hover:text-gray-900"
                        >
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <div className="space-x-2">
                        <button
                          onClick={() => handleEdit(vacancy)}
                          className="text-indigo-600 hover:text-indigo-900"
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => handleDelete(vacancy._id)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </div>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default VacancyList;