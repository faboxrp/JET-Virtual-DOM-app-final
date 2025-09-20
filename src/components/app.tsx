/**
 * @license
 * Copyright (c) 2014, 2023, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { registerCustomElement } from "ojs/ojvcomponent";
import { h } from "preact";
import { useEffect, useState } from "preact/hooks";
import Context = require("ojs/ojcontext");
import CoreRouter = require('ojs/ojcorerouter');
import UrlParamAdapter = require('ojs/ojurlparamadapter');
import { Header } from "./header";
import { Footer } from "./footer";
import RouterContentContainer from "./RouterContent/RouterContentContainer";
import "oj-c/drawer-layout";
import "ojs/ojnavigationlist";

type Props = Readonly<{
  appName?: string;
  userLogin?: string;
}>;

export const App = registerCustomElement(
  "app-root",
  ({ appName = "Avance de Obra - Zidko S.A.", userLogin = "admin@zidko.com" }: Props) => {

    // Router setup
    const routes = [
      { path: '', redirect: 'dashboard' },
      { path: 'dashboard', detail: { label: 'Dashboard', iconClass: 'oj-ux-ico-bar-chart' } },
      { path: 'incidents', detail: { label: 'Incidents', iconClass: 'oj-ux-ico-fire' } },
      { path: 'customers', detail: { label: 'Customers', iconClass: 'oj-ux-ico-contact-group' } },
      { path: 'about', detail: { label: 'About', iconClass: 'oj-ux-ico-information-s' } },
      { path: 'employees', detail: { label: 'Employees', iconClass: 'oj-ux-ico-employee' } }
    ];

    const [router] = useState(() => new CoreRouter(routes, {
      urlAdapter: new UrlParamAdapter()
    })
  );
  

    useEffect(() => {
      Context.getPageContext().getBusyContext().applicationBootstrapComplete();
    }, []);



    return (
      <div class="oj-web-applayout-page">
        <Header
          appName={appName}
          userLogin={userLogin}
          router={router}
        />

        <main class="oj-web-applayout-content oj-web-applayout-max-width">
          <RouterContentContainer router={router} />
        </main>

        <Footer />
      </div>
    );
  }
);