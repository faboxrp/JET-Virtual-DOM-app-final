/**
 * @license
 * Copyright (c) 2014, 2024, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { h } from "preact";
import { useState, useEffect } from "preact/hooks";
import CoreRouter = require('ojs/ojcorerouter');
import DashboardPage from "../Pages/DashboardPage";
import IncidentsPage from "../Pages/IncidentsPage";
import CustomersPage from "../Pages/CustomersPage";
import AboutPage from "../Pages/AboutPage";

type Props = Readonly<{
  router: CoreRouter<any, any, any, any>;
}>;

export default function RouterContentContainer({ router }: Props) {
  const [currentRoute, setCurrentRoute] = useState<string>('dashboard');

  useEffect(() => {
    const handleStateChange = (state: any) => {
      if (state && state.state) {
        setCurrentRoute(state.state.path);
      }
    };

    const subscription = router.currentState.subscribe(handleStateChange);
    router.sync();

    return () => {
      if (subscription && subscription.unsubscribe) {
        subscription.unsubscribe();
      }
    };
  }, [router]);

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
      case 'employees':
        return <div>Employees Page (not implemented yet)</div>;
      default:
        return <DashboardPage />;
    }
  };

  return (
    <>
      {renderCurrentPage()}
    </>
  );
}