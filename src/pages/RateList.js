import React, { useState, useEffect } from 'react';
import axios from 'axios';

const RateList = () => {
    const [rates, setRates] = useState([]);
    const [newRate, setNewRate] = useState({ maxWeight: '', maxLength: '', maxGirth: '', ukMainland: '', highlandsIslands: '', northernIreland: '' });
    const [editingRate, setEditingRate] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');
    const [formError, setFormError] = useState('');

    const headers = {
        'Auth': localStorage.getItem('accessToken')
    };

    useEffect(() => {
        fetchRates();
    }, []);

    const fetchRates = async () => {
        try {
            setLoading(true);
            const response = await axios.get('https://beta.e-square.co.uk:3003/rates', { headers });
            setRates(response.data);
            setLoading(false);
        } catch (error) {
            setError('Error fetching rates');
            setLoading(false);
            console.error('Error fetching rates:', error);
        }
    };

    const handleChange = (e) => {
        setNewRate({ ...newRate, [e.target.name]: e.target.value });
    };

    const validateForm = () => {
        const { maxWeight, maxLength, maxGirth, ukMainland, highlandsIslands, northernIreland } = newRate;
        if (!maxWeight || !maxLength || !maxGirth || !ukMainland || !highlandsIslands || !northernIreland) {
            setFormError('All fields are required.');
            return false;
        }
        setFormError('');
        return true;
    };

    const addRate = async (e) => {
        e.preventDefault();
        if (!validateForm()) return;

        try {
            await axios.post('https://beta.e-square.co.uk:3003/rates', newRate, { headers });
            fetchRates();
            setNewRate({ maxWeight: '', maxLength: '', maxGirth: '', ukMainland: '', highlandsIslands: '', northernIreland: '' });
        } catch (error) {
            setError('Error adding rate');
            console.error('Error adding rate:', error);
        }
    };

    const updateRate = async (e, id) => {
        e.preventDefault();
        if (!validateForm()) return;
        if (!window.confirm('Are you sure you want to update this rate?')) return;

        try {
            await axios.put(`https://beta.e-square.co.uk:3003/rates/${id}`, newRate, { headers });
            fetchRates();
            setEditingRate(null);
            setNewRate({ maxWeight: '', maxLength: '', maxGirth: '', ukMainland: '', highlandsIslands: '', northernIreland: '' });
        } catch (error) {
            setError('Error updating rate');
            console.error('Error updating rate:', error);
        }
    };

    const deleteRate = async (id) => {
        if (!window.confirm('Are you sure you want to delete this rate?')) return;

        try {
            await axios.delete(`https://beta.e-square.co.uk:3003/rates/${id}`, { headers });
            fetchRates();
        } catch (error) {
            setError('Error deleting rate');
            console.error('Error deleting rate:', error);
        }
    };

    const cancelEdit = () => {
        setEditingRate(null);
        setNewRate({ maxWeight: '', maxLength: '', maxGirth: '', ukMainland: '', highlandsIslands: '', northernIreland: '' });
    };

    return (
        <div className="container-fluid">
            {/* start page title */}
            <div className="row">
                <div className="col-12">
                    <div className="page-title-box d-sm-flex align-items-center justify-content-between">
                        <h4 className="mb-sm-0 font-size-18"> Rate List </h4>
                    </div>
                </div>
            </div>
            {/* end page title */}
            <div className="row justify-content-center">
                <div className="col-lg-9">
                    <div className="card">
                        <div className='wrapryu'>
                            <section className='form-section'>
                                <h2>{editingRate ? 'Edit Rate' : 'Add New Rate'}</h2>
                                {error && <p className="error-message">{error}</p>}
                                {formError && <p className="form-error-message">{formError}</p>}
                                <div className='form-container'>
                                    <form className='rate-form'>
                                        <div className='input-row'>
                                            <input type="number" name="maxWeight" value={newRate.maxWeight || ''} onChange={handleChange} placeholder="Max Weight (kg)" />
                                            <input type="number" name="maxLength" value={newRate.maxLength || ''} onChange={handleChange} placeholder="Max Length (cm)" />
                                            <input type="number" name="maxGirth" value={newRate.maxGirth || ''} onChange={handleChange} placeholder="Max Girth (cm)" />
                                        </div>
                                        <div className='input-row'>
                                            <input type="number" name="ukMainland" value={newRate.ukMainland || ''} onChange={handleChange} placeholder="UK Mainland (£)" />
                                            <input type="number" name="highlandsIslands" value={newRate.highlandsIslands || ''} onChange={handleChange} placeholder="Highlands Islands (£)" />
                                            <input type="number" name="northernIreland" value={newRate.northernIreland || ''} onChange={handleChange} placeholder="Northern Ireland (£)" />
                                        </div>
                                        <div className="button-row">
                                            <button className='submit-button' onClick={editingRate ? (e) => updateRate(e, editingRate.id) : addRate}>
                                                {editingRate ? <><i className="fas fa-save"></i> Update Rate</> : <><i className="fas fa-plus"></i> Add Rate</>}
                                            </button>
                                            {editingRate && (
                                                <button className='cancel-button' onClick={cancelEdit}>
                                                    <i className="fas fa-times"></i> Cancel
                                                </button>
                                            )}
                                        </div>
                                    </form>
                                </div>
                            </section>

                            {loading ? <p className='Loading'>Loading rates...</p> : (
                                <section className='rates-list'>
                                    {rates.map(rate => (
                                        <div className='rate-card' key={rate.id}>
                                            <div className='rate-info'>
                                                <span>Max Weight:<strong> {rate.maxWeight} kg</strong></span>
                                                <span>Max Length:<strong> {rate.maxLength} cm</strong></span>
                                                <span>Max Girth:<strong> {rate.maxGirth} cm</strong></span>
                                            </div>
                                            <div className='rate-actions'>
                                                <button onClick={() => {
                                                    if (window.confirm('Are you sure you want to edit this rate?')) {
                                                        setEditingRate(rate);
                                                        setNewRate(rate);
                                                    }
                                                }}>
                                                    <i className="fas fa-edit"></i> Edit
                                                </button>
                                                <button onClick={() => deleteRate(rate.id)}><i className="fas fa-trash-alt"></i> Delete</button>
                                            </div>
                                        </div>
                                    ))}
                                </section>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RateList;
