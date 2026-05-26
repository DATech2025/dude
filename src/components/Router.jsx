import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import AdminLayout from "./Admin/AdminLayout";
import Dashboard from "./Admin/Home";
import WorkersList from "./Admin/WorkersList";
import WorkerApproval from "./Admin/WorkerApproval";
import Login from "./Admin/Login";
import ProtectedRoute from "./Admin/ProtectedRoute";
import WorkerDashboard from "./Worker/WorkerDashboard";
import WorkerLogin from "./Worker/WorkerLogin";
import WorkerProtected from "./Worker/WorkerProtected";
import WorkerLayout from "./Worker/WorkerLayout";
import UserLogin from "./User/UserLogin";
import UserProtected from "./User/UserProtected";
import UserLayout from "./User/UserLayout";
import WorkerProfile from "./User/WorkerProfile";
import Booking from "./User/Booking";
import MyBookings from "./User/MyBookings";
import Home from "./User/Home";

const Router = () => {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/login" element={<Login />} />

                <Route
                    path="/admin"
                    element={
                        <ProtectedRoute>
                            <AdminLayout />
                        </ProtectedRoute>
                    }
                >
                    <Route index element={<Dashboard />} />
                    <Route path="workers" element={<WorkersList />} />
                    <Route path="approval" element={<WorkerApproval />} />
                </Route>

                <Route path="/worker/login" element={<WorkerLogin />} />

                <Route
                    path="/worker"
                    element={
                        <WorkerProtected>
                            <WorkerLayout />
                        </WorkerProtected>
                    }
                >
                    <Route index element={<WorkerDashboard />} />
                    <Route path="jobs" element={<div>Jobs Page</div>} />
                    <Route path="profile" element={<div>Profile Page</div>} />
                </Route>


                <Route path="/user/login" element={<UserLogin />} />
                <Route
                    path="/user"
                    element={
                        <UserProtected>
                            <UserLayout />
                        </UserProtected>
                    }
                >
                    <Route index element={<Home />} />
                    <Route path="workers/:service" element={<WorkersList />} />
                    <Route path="worker/:id" element={<WorkerProfile />} />
                    <Route path="booking/:id" element={<Booking />} />
                    <Route path="bookings" element={<MyBookings />} />
                </Route>
            </Routes>
        </BrowserRouter>
    );
};

export default Router;