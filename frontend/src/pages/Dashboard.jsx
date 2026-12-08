
import React, { useEffect, useState } from 'react';

import {
    getDashboardSummary,
    getAllMembers,
    getAllMembershipPlans,
    getAllPayments
} from '../services/api';

import '../style/Dashboard.css';

function Dashboard() {

    const [summary, setSummary] = useState(null);
    const [members, setMembers] = useState([]);
    const [plans, setPlans] = useState([]);
    const [payments, setPayments] = useState([]);

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {

        const fetchDashboardData = async () => {

            try {
                const [
                    summaryData,
                    membersData,
                    plansData,
                    paymentsData
                ] = await Promise.all([
                    getDashboardSummary(),
                    getAllMembers(),
                    getAllMembershipPlans(),
                    getAllPayments()
                ]);

                setSummary(summaryData);

                setMembers(
                    Array.isArray(membersData)
                        ? membersData
                        : membersData.results || []
                );

                setPlans(
                    Array.isArray(plansData)
                        ? plansData
                        : plansData.results || []
                );

                setPayments(
                    Array.isArray(paymentsData)
                        ? paymentsData
                        : paymentsData.results || []
                );

            } catch (err) {
                setError(err.message);
            } finally {
                setLoading(false);
            }
        };

        fetchDashboardData();

    }, []);

    if (loading) {
        return <h2>Loading Admin Dashboard...</h2>;
    }

    if (error) {
        return <p>Error: {error}</p>;
    }

    return (

        <div className="dashboard-container">

            {/* Dashboard Header */}

            <div className="dashboard-header">

                <h1>Welcome to FitFlow Admin Dashboard</h1>

                <p>Smart Gym Management System</p>

            </div>


            {/* Dashboard Summary */}

            <section>

                <h2>Dashboard Overview</h2>

                <div className="dashboard-cards">

                    <div className="dashboard-card">
                        <h3>Total Members</h3>
                        <h2>{summary?.total_members ?? 0}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h3>Total Membership Plans</h3>
                        <h2>{summary?.total_plans ?? 0}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h3>Total Payments</h3>
                        <h2>{summary?.total_payments ?? 0}</h2>
                    </div>

                    <div className="dashboard-card">
                        <h3>Active Members</h3>
                        <h2>{summary?.active_members ?? 0}</h2>
                    </div>

                </div>

            </section>


            {/* Members List */}

            <section>

                <h2>Members List</h2>

                {members.length > 0 ? (

                    <div className="dashboard-table-container">

                        <table className="dashboard-table">

                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Name</th>
                                    <th>Age</th>
                                    <th>Gender</th>
                                    <th>Weight</th>
                                    <th>Height</th>
                                    <th>BMI</th>
                                </tr>
                            </thead>

                            <tbody>

                                {members.map((member) => (

                                    <tr key={member.id}>

                                        <td>{member.id}</td>

                                        <td>
                                            {member.user_details?.first_name ||
                                             member.first_name ||
                                             member.user?.username ||
                                             member.username ||
                                             '-'}
                                        </td>

                                        <td>{member.age ?? '-'}</td>

                                        <td>{member.gender || '-'}</td>

                                        <td>{member.weight ?? '-'} kg</td>

                                        <td>{member.height ?? '-'} cm</td>

                                        <td>{member.bmi ?? '-'}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                ) : (

                    <p>No members available.</p>

                )}

            </section>


            {/* Membership Plans */}

            <section>

                <h2>Membership Plans</h2>

                {plans.length > 0 ? (

                    <div className="dashboard-cards">

                        {plans.map((plan) => (

                            <div className="dashboard-card" key={plan.id}>

                                <h3>{plan.name}</h3>

                                <p>
                                    <strong>Duration:</strong>{' '}
                                    {plan.duration} days
                                </p>

                                <p>
                                    <strong>Fee:</strong> ₹{plan.fee}
                                </p>

                                <p>
                                    <strong>Description:</strong>{' '}
                                    {plan.description || 'No description'}
                                </p>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p>No membership plans available.</p>

                )}

            </section>


            {/* Payment Management */}

            <section>

                <h2>Payment Details</h2>

                {payments.length > 0 ? (

                    <div className="dashboard-table-container">

                        <table className="dashboard-table">

                            <thead>

                                <tr>
                                    <th>ID</th>
                                    <th>Member</th>
                                    <th>Amount</th>
                                    <th>Payment Date</th>
                                    <th>Due Date</th>
                                    <th>Payment Method</th>
                                    <th>Status</th>
                                    <th>Transaction ID</th>
                                </tr>

                            </thead>

                            <tbody>

                                {payments.map((payment) => (

                                    <tr key={payment.id}>

                                        <td>{payment.id}</td>

                                        <td>
                                            {payment.member_name ||
                                             payment.member_details?.username ||
                                             payment.member ||
                                             '-'}
                                        </td>

                                        <td>₹{payment.amount}</td>

                                        <td>{payment.payment_date || '-'}</td>

                                        <td>{payment.due_date || '-'}</td>

                                        <td>{payment.payment_method || '-'}</td>

                                        <td>{payment.status || '-'}</td>

                                        <td>{payment.transaction_id || '-'}</td>

                                    </tr>

                                ))}

                            </tbody>

                        </table>

                    </div>

                ) : (

                    <p>No payment records available.</p>

                )}

            </section>

        </div>

    );

}

export default Dashboard;
