
import React, { useEffect, useState } from 'react';

import {
    getMemberProfile,
    getMemberMemberships,
    getWorkoutPlans,
    getDietPlans,
    getCalorieTracker,
    addCalorieRecord,
    getDailyCalorieTotal
} from '../services/api';


function MemberDashboard() {

    const [member, setMember] = useState(null);
    const [memberships, setMemberships] = useState([]);
    const [workoutPlans, setWorkoutPlans] = useState([]);
    const [dietPlans, setDietPlans] = useState([]);
    const [calorieRecords, setCalorieRecords] = useState([]);

    const [dailyTotal, setDailyTotal] = useState(0);

    const [foodName, setFoodName] = useState('');
    const [calories, setCalories] = useState('');

    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);

    const fetchCalorieData = async () => {
        const [records, total] = await Promise.all([
            getCalorieTracker(),
            getDailyCalorieTotal()
        ]);

        setCalorieRecords(
            Array.isArray(records) ? records : records.results || []
        );

        setDailyTotal(total.total_calories || 0);
    };

    useEffect(() => {

        const fetchMemberData = async () => {

            try {

                const profileData = await getMemberProfile();
                const membershipData = await getMemberMemberships();
                const workoutData = await getWorkoutPlans();
                const dietData = await getDietPlans();

                setMember(profileData);

                setMemberships(
                    Array.isArray(membershipData)
                        ? membershipData
                        : membershipData.results || []
                );

                setWorkoutPlans(
                    Array.isArray(workoutData)
                        ? workoutData
                        : workoutData.results || []
                );

                setDietPlans(
                    Array.isArray(dietData)
                        ? dietData
                        : dietData.results || []
                );

                await fetchCalorieData();

            } catch (err) {

                setError(err.message);

            } finally {

                setLoading(false);

            }

        };

        fetchMemberData();

    }, []);


    const handleAddFood = async (e) => {

        e.preventDefault();

        setMessage('');
        setError('');

        try {

            setSaving(true);

            await addCalorieRecord(foodName, Number(calories));

            setFoodName('');
            setCalories('');

            await fetchCalorieData();

            setMessage('Food added successfully!');

        } catch (err) {

            setError(err.message);

        } finally {

            setSaving(false);

        }

    };


    if (loading) {
        return <h2>Loading Member Dashboard...</h2>;
    }

    if (error && !member) {
        return <p>{error}</p>;
    }


    return (

        <div className="dashboard-container">

            <div className="dashboard-header">

                <h1>
                    Welcome, {member?.user_details?.first_name || member?.first_name || member?.user?.username || 'Member'}!
                </h1>

                <p>FitFlow Member Dashboard</p>

            </div>


            {/* Member Profile */}

            <section>

                <h2>My Profile</h2>

                {member && (

                    <div className="dashboard-cards">

                        <div className="dashboard-card">
                            <h3>Age</h3>
                            <p>{member.age}</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Gender</h3>
                            <p>{member.gender}</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Weight</h3>
                            <p>{member.weight} kg</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Height</h3>
                            <p>{member.height} cm</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>Current Weight</h3>
                            <p>{member.current_weight} kg</p>
                        </div>

                        <div className="dashboard-card">
                            <h3>BMI</h3>
                            <p>{member.bmi}</p>
                        </div>

                    </div>

                )}

            </section>


            {/* Membership Details */}

            <section>

                <h2>My Membership</h2>

                {memberships.length > 0 ? (

                    <div className="dashboard-cards">

                        {memberships.map((membership) => (

                            <div className="dashboard-card" key={membership.id}>

                                <h3>Membership #{membership.id}</h3>

                                <p>
                                    <strong>Plan:</strong>{' '}
                                    {membership.plan_name || membership.plan}
                                </p>

                                <p>
                                    <strong>Start Date:</strong>{' '}
                                    {membership.start_date}
                                </p>

                                <p>
                                    <strong>End Date:</strong>{' '}
                                    {membership.end_date}
                                </p>

                                <p>
                                    <strong>Status:</strong>{' '}
                                    {membership.status}
                                </p>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p>No membership details available.</p>

                )}

            </section>


            {/* Workout Plans */}

            <section>

                <h2>My Workout Plans</h2>

                {workoutPlans.length > 0 ? (

                    <div className="dashboard-cards">

                        {workoutPlans.map((workout) => (

                            <div className="dashboard-card" key={workout.id}>

                                <h3>{workout.title}</h3>

                                <p>
                                    <strong>Description:</strong>{' '}
                                    {workout.description}
                                </p>

                                <p>
                                    <strong>Duration:</strong>{' '}
                                    {workout.duration}
                                </p>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p>No workout plans available.</p>

                )}

            </section>


            {/* Diet Plans */}

            <section>

                <h2>My Diet Plans</h2>

                {dietPlans.length > 0 ? (

                    <div className="dashboard-cards">

                        {dietPlans.map((diet) => (

                            <div className="dashboard-card" key={diet.id}>

                                <h3>{diet.title}</h3>

                                <p>
                                    <strong>Description:</strong>{' '}
                                    {diet.description}
                                </p>

                                <p>
                                    <strong>Daily Calories:</strong>{' '}
                                    {diet.daily_calories} kcal
                                </p>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p>No diet plans available.</p>

                )}

            </section>


            {/* Calorie Tracker */}

            <section>

                <h2>My Calorie Tracker</h2>

                <div className="dashboard-card">

                    <h3>Today's Total Calories</h3>

                    <h2>{dailyTotal} kcal</h2>

                    <p>Date: {new Date().toLocaleDateString()}</p>

                </div>


                <form onSubmit={handleAddFood}>

                    <div>
                        <label>Food Name</label>

                        <input
                            type="text"
                            placeholder="Enter food name"
                            value={foodName}
                            onChange={(e) => setFoodName(e.target.value)}
                            required
                        />
                    </div>

                    <div>
                        <label>Calories (kcal)</label>

                        <input
                            type="number"
                            placeholder="Enter calories"
                            value={calories}
                            onChange={(e) => setCalories(e.target.value)}
                            min="1"
                            required
                        />
                    </div>

                    <button type="submit" disabled={saving}>
                        {saving ? 'Adding...' : 'Add Food'}
                    </button>

                </form>

                {message && <p>{message}</p>}
                {error && <p>{error}</p>}


                <h3>Food Records</h3>

                {calorieRecords.length > 0 ? (

                    <div className="dashboard-cards">

                        {calorieRecords.map((record) => (

                            <div className="dashboard-card" key={record.id}>

                                <h3>{record.food_name}</h3>

                                <p>
                                    <strong>Calories:</strong>{' '}
                                    {record.calories} kcal
                                </p>

                                <p>
                                    <strong>Date:</strong>{' '}
                                    {record.date}
                                </p>

                            </div>

                        ))}

                    </div>

                ) : (

                    <p>No calorie records available.</p>

                )}

            </section>

        </div>

    );

}

export default MemberDashboard;
