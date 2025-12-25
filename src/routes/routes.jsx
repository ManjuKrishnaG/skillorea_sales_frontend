import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import SalesLogin from '../auth/login.jsx';
import SalesRegister from '../auth/register.jsx';
import SalesDashboard from '../pages/dashboard/dashboard.jsx';
import SalesProfile from '../pages/profile/view_profile.jsx';
import Confirm_Account from '../screens/confirmEmail.jsx';
import Student_Login_With_Otp from '../auth/login_with_otp.jsx';
import Otp_Login from '../auth/otp.jsx';
import Permission_List from '../pages/permission/permission_management.jsx';
import Role_Permission from '../pages/permission/role_management.jsx';
import Mou_Detail_List from '../pages/mou/mou_detail_list.jsx';
import Mou_Add_Form from '../pages/mou/mou_add_form.jsx';
import Mou_Preview from '../pages/mou/mou_preview.jsx';
import PublicRoute from '../publicRoutes.jsx';
import Enrollment_Enquiry_Support from '../../src/pages/enquiry/enrollment_enquiry.jsx';
import Enrollment_Terms_Condition from '../../src/pages/termsandconditions/terms_conditions.jsx';


const AppRoute = () => {
    return (
        <Router>
            <Routes>
                    

                <Route element={<PublicRoute />}>
                    <Route path="/" element={<SalesLogin />} />
                    <Route path="/login-with-otp" element={<Student_Login_With_Otp />} />
                    <Route path="/login-with-otp/otp" element={<Otp_Login />} />
                    <Route path="/confirm-account" element={<Confirm_Account />} />
                    <Route path="/login" element={<SalesLogin />} />
                    <Route path="/register" element={<SalesRegister />} />
                    <Route path="/enquiry-support" element={<Enrollment_Enquiry_Support />} />
                                    <Route path="/enrollment/terms-conditions" element={<Enrollment_Terms_Condition />} />


                </Route>

                <Route path="/sales/mou/list/Add" element={<Mou_Add_Form />} />
                <Route path="/sales/mou/list" element={<Mou_Detail_List />} />
                <Route path='/superadmin/permission/role_permission' element={<Role_Permission />} />
                <Route path="/superadmin/permission" element={<Permission_List />} />
               
                <Route path="/sales_dashboard" element={<SalesDashboard />} />
                <Route path="/sales_profile" element={<SalesProfile />} />
                <Route path="/sales/mou/preview" element={<Mou_Preview />} />

            
            </Routes>
        </Router>
    );
}

export default AppRoute;
