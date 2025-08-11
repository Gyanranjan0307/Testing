import { Routes, Route } from "react-router-dom";

import FombuilderPage from "../pages/FombuilderPage";
import { ClaimsPage } from "../pages/ClaimsPage";
import Assignments from "../pages/Assignments";
import ApprovalsPage from "../pages/ApprovalsPage";
import InvoicePage from "../pages/InvoicePage";
import SettingPage from "../pages/CompanySetup";
import { DashBoardPage } from "../pages/DashBoardPage";
import SignInPage from "../pages/SignInPage";
// import TimelinePage from "../pages/TimeLinePage";
import { MailInboxPage } from "../pages/MailInboxPage";
import ILATemplateSelection from "../components/TimeLine/ILA";
import LORTemplateSelection from "../components/TimeLine/LOR";
import JIRComponent from "../components/TimeLine/JIRComponent";
import ILAForm from "../components/TimeLine/ILAForm";

// Timeline steps
// import Surveyor from "../components/survey/Surwayer";
import AssignmentCreate from "../components/claim/AssignmentCreate";
import LOR from "../components/forms/LOR";
import LORForm from "../components/TimeLine/LORForm";
import Consent from "../components/forms/Consent";
import FSR from "../components/forms/FSR";
import Invoice from "../components/forms/Invoice";
import Assessment from "../components/forms/Assessment";
import BBND_DBND from "../components/forms/BBND-DBND";
import Delivery from "../components/forms/Delivery";
import Reconciliation from "../components/forms/Reconciliation";
import Close from "../components/forms/Close";
import AssignmentApproval from "../components/Approvals/Assignment-Approval";
import CreditLimitApproval from "../components/Approvals/CreditLimit-Approval";
import PolicyDocApproval from "../components/Approvals/PolicyDoc-Approval";
import CustomerApproval from "../components/Approvals/Customer-Approval";
import CustomerLORApproval from "../components/Approvals/CustomerLOR-Approval";
import ILA_PSR_Approval from "../components/Approvals/ILA-PSR_Approval";
import LORApproval from "../components/Approvals/LOR-Approval";
import InvoiceApproval from "../components/Approvals/Invoice-Approval";
import SBCApproval from "../components/Approvals/SBC-Approval";
import Demo from "../components/Approvals/Demo";
// import FormList from "../formbuilder/components/FormList/FormList";
import FormView from "../formbuilder/components/FormView/FormView";
import RolePage from "../pages/RolePage";
import LocationPage from "../pages/LocationPage";
import ProductPage from "../pages/ProductPage";
import FinancePage from "../pages/FinancePage";
import CustomersPage from "../pages/CustomersPage";
import EmployeePage from "../pages/EmployeePage";
import InsurancePage from "../pages/InsurancePage";
import AssignmentsPage from "../pages/Assignments";
import ReimburesmentPage from "../pages/ReimburesmentPage";
import KnowledgeBasePage from "../pages/KnowledgeBasePage";
import LogisticPage from "../pages/LogisticPage";
import ClaimDetailsPage from "../components/TimeLine/ClaimDetailsPage";
 
import AssignSurveyorPage from "../components/TimeLine/AssignSurveyorPage";
import FormList from "../formbuilder/components/FormList/FormList";
// import FormBuilder from "../formbuilder/components/FormBuilder/FormBuilder";

const AppRoutes = () => {
  return (
    <Routes>
      {/* Main Routes */}
      <Route path="/" element={<DashBoardPage />} />
      <Route path="/dashboard" element={<DashBoardPage />} />
      <Route path="/claims" element={<ClaimsPage />} />
      <Route path="/assign-surveyor" element={<Assignments />} />
      <Route path="/approvals" element={<ApprovalsPage />} />
      <Route path="/invoice" element={<InvoicePage />} />
      <Route path="/templates/item" element={<FombuilderPage />} />
      <Route path="/company-setup" element={<SettingPage />} />
      <Route path="/signin" element={<SignInPage />} />
      <Route path="/email" element={<MailInboxPage />} />
      <Route path="/forms" element={<FormList />} />
      <Route path="/forms/:formId" element={<FormView />} />
      <Route path="/role" element={<RolePage/>}/>
      <Route path="/location" element={<LocationPage/>}/>
      <Route path="/products" element={<ProductPage/>}/>
      <Route path="/finance" element={<FinancePage/>}/>
      <Route path="/customers" element={<CustomersPage/>}/>
      <Route path="/employee" element={<EmployeePage/>}/>
      <Route path="/insurance" element={<InsurancePage/>}/>
      <Route path="/assignments" element={<AssignmentsPage/>}/>
      <Route path="/reimbursement" element={<ReimburesmentPage/>}/>
      <Route path="/knowledgebase" element={<KnowledgeBasePage/>}/>
      <Route path="/logistic" element={<LogisticPage/>}/>
      <Route path="/ila-template" element={<ILATemplateSelection />} />
      {/* <Route path="/ila-form" element={<ILAForm/>} /> */}
      <Route path="/lor-template" element={<LORTemplateSelection />} />
      <Route path="/jir" element={<JIRComponent />} />
      <Route path="/assignment/create" element={<AssignmentCreate/>}/>
      <Route path="/claim/:id" element={<ClaimDetailsPage />} />
            <Route path="/claim/:id/stage/:stage" element={<ClaimDetailsPage />} />
            <Route path="/claim/:id/stage/:stage/tab/:tab" element={<ClaimDetailsPage />} />
      {/* TEMP: Standalone LORForm preview route */}
      <Route path="/lorform-preview" element={<LORForm />} />
            <Route path="/claim/:id/timeline" element={<ClaimDetailsPage />} />
            <Route path="/assign-surveyor" element={<AssignSurveyorPage />} />
 <Route path="ila" element={<ILATemplateSelection />} />
        <Route path="lor-template" element={<LORTemplateSelection />} />
        <Route path="templates/display" element={<FormList />} />
      {/* Timeline Route with nested pages */}
      {/* <Route path="/timeline" element={<ClaimDetailsPage />}>
        <Route path="assignment" element={<AssignmentCreate />} />
        <Route path="surveyor" element={<SurveyorStage/>} />
        <Route path="jir" element={<JIRStage />} />
        <Route path="ilaprocess" element={<ILAForm />} />
        <Route path="lorprocess" element={<LOR />} />
        <Route path="assessment" element={<ILAForm />} />
        <Route path="consent" element={<Consent />} />
        <Route path="fsr" element={<FSR />} />
        <Route path="invoice" element={<Invoice />} />
        <Route path="bbnddbnd" element={<Assessment />} />
      
        <Route path="delivery" element={<Delivery />} />
        <Route path="reconciliation" element={<Reconciliation />} />
        <Route path="close" element={<Close />} />
        <Route path="jir" element={<JIRComponent />} />
        <Route path="ila" element={<ILATemplateSelection />} />
        <Route path="lor-template" element={<LORTemplateSelection />} />
      </Route>

      <Route path="/approvals" element={<ApprovalsPage />}>
        <Route index element={<Demo />} />
        <Route path="ila-psr-approval" element={<ILA_PSR_Approval />} />
        <Route path="lor-approval" element={<LORApproval />} />
        <Route path="invoice-approval" element={<InvoiceApproval />} />
        <Route path="sbc-approval" element={<SBCApproval />} />
        <Route path="assignment-approval" element={<AssignmentApproval />} />
        <Route path="credit-limit-approval" element={<CreditLimitApproval />} />
        <Route path="policy-doc-approval" element={<PolicyDocApproval />} />
        <Route path="customer-approval" element={<CustomerApproval />} />
        <Route path="customer-lor-approval" element={<CustomerLORApproval />} />
      </Route> */}
    </Routes>
  );
};

export default AppRoutes;
