const API_URL = 'http://127.0.0.1:8000/api';

export const loginUser = async (username, password) => {
    const response = await fetch(`${API_URL}/members/login/`, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({
            username: username,
            password: password,
        }),
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || data.error || 'Login failed');
    }

    return data;
};

export const getDashboardSummary = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/dashboard/summary/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load dashboard');
    }

    return data;
};


export const getMemberProfile = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/members/members/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load member profile');
    }

    return Array.isArray(data) ? data[0] : data;
};


export const getCurrentUser = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(`${API_URL}/members/me/`, {
        method: 'GET',
        headers: {
            'Content-Type': 'application/json',
            'Authorization': `Token ${token}`,
        },
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to identify user');
    }

    return data;
};

export const getMemberMemberships = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/memberships/member-memberships/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || 'Unable to load membership details'
        );
    }

    return data;
};


export const getWorkoutPlans = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/fitness/workout-plans/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load workout plans');
    }

    return data;
};

export const getDietPlans = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/fitness/diet-plans/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load diet plans');
    }

    return data;
};

export const getCalorieTracker = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/fitness/calorie-tracker/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load calorie records');
    }

    return data;
};

export const addCalorieRecord = async (food_name, calories) => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/fitness/calorie-tracker/`,
        {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
            body: JSON.stringify({
                food_name,
                calories
            }),
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(
            data.detail || 'Unable to add calorie record'
        );
    }

    return data;
};

export const getDailyCalorieTotal = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/fitness/calorie-tracker/daily_total/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load daily calorie total');
    }

    return data;
};

export const getAllMembers = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/members/members/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load members');
    }

    return data;
};

export const getAllMembershipPlans = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/memberships/plans/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load membership plans');
    }

    return data;
};

export const getAllPayments = async () => {
    const token = localStorage.getItem('token');

    const response = await fetch(
        `${API_URL}/payments/payments/`,
        {
            method: 'GET',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Token ${token}`,
            },
        }
    );

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.detail || 'Unable to load payments');
    }

    return data;
};