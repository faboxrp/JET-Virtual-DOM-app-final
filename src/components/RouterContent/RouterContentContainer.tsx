/**
 * @license
 * Copyright (c) 2014, 2024, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useState } from "preact/hooks";
import DashboardPage from "../Pages/DashboardPage";
import IncidentsPage from "../Pages/IncidentsPage";
import CustomersPage from "../Pages/CustomersPage";
import AboutPage from "../Pages/AboutPage";

type Props = Readonly<{
  currentRoute: string;
}>;

export default function RouterContentContainer({ currentRoute }: Props) {
  const renderCurrentPage = () => {
    switch (currentRoute) {
      case 'dashboard':
        return <DashboardPage />;
      case 'incidents':
        return <IncidentsPage />;
      case 'customers':
        return <CustomersPage />;
      case 'about':
        return <AboutPage />;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <div class="oj-web-applayout-content">
      <div class="oj-web-applayout-max-width">
        {renderCurrentPage()}
      </div>
    </div>
  );
}