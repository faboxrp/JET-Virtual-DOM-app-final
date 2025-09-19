/**
 * @license
 * Copyright (c) 2014, 2023, Oracle and/or its affiliates.
 * Licensed under The Universal Permissive License (UPL), Version 1.0
 * as shown at https://oss.oracle.com/licenses/upl/
 * @ignore
 */
import { registerCustomElement } from "ojs/ojvcomponent";
import { h } from "preact";
import { useEffect, useState, useRef } from "preact/hooks";
import Context = require("ojs/ojcontext");
import * as ResponsiveUtils from "ojs/ojresponsiveutils";
import CoreRouter = require('ojs/ojcorerouter');
import UrlParamAdapter = require('ojs/ojurlparamadapter');
import { TabData } from 'oj-c/tab-bar';
import { Footer } from "./footer";
import RouterContentContainer from "./RouterContent/RouterContentContainer";
import "oj-c/drawer-layout";
import "oj-c/tab-bar";
import "oj-c/button";
import "ojs/ojnavigationlist";
import "ojs/ojtoolbar";
import "ojs/ojmenu";
import "ojs/ojbutton";

// JSX declarations
declare global {
  namespace JSX {
    interface IntrinsicElements {
      'oj-c-drawer-layout': any;
      'oj-c-tab-bar': any;
      'oj-c-button': any;
      'oj-navigation-list': any;
      'oj-toolbar': any;
      'oj-menu-button': any;
      'oj-menu': any;
      'oj-option': any;
    }
  }
}

type Props = Readonly<{
  appName?: string;
  userLogin?: string;
}>;

export const App = registerCustomElement(
  "app-root",
  ({ appName = "App Name", userLogin = "john.hancock@oracle.com" }: Props) => {
    const [currentRoute, setCurrentRoute] = useState<string>('dashboard');
    const [drawerOpened, setDrawerOpened] = useState(false);
    const mediaQueryRef = useRef<MediaQueryList>(window.matchMedia(ResponsiveUtils.getFrameworkQuery("sm-only")!));
    const [isSmallScreen, setIsSmallScreen] = useState(mediaQueryRef.current.matches);

    // Navigation data
    const navData: TabData<string>[] = [
      { itemKey: 'dashboard', label: 'Dashboard', icon: { type: 'class', class: 'oj-ux-ico-bar-chart' } },
      { itemKey: 'incidents', label: 'Incidents', icon: { type: 'class', class: 'oj-ux-ico-fire' } },
      { itemKey: 'customers', label: 'Customers', icon: { type: 'class', class: 'oj-ux-ico-contact-group' } },
      { itemKey: 'about', label: 'About', icon: { type: 'class', class: 'oj-ux-ico-information-s' } }
    ];

    // Router setup
    const routes = [
      { path: '', redirect: 'dashboard' },
      { path: 'dashboard', detail: { label: 'Dashboard', iconClass: 'oj-ux-ico-bar-chart' } },
      { path: 'incidents', detail: { label: 'Incidents', iconClass: 'oj-ux-ico-fire' } },
      { path: 'customers', detail: { label: 'Customers', iconClass: 'oj-ux-ico-contact-group' } },
      { path: 'about', detail: { label: 'About', iconClass: 'oj-ux-ico-information-s' } }
    ];

    const [router] = useState(() => new CoreRouter(routes, {
      urlAdapter: new UrlParamAdapter()
    }));

    useEffect(() => {
      Context.getPageContext().getBusyContext().applicationBootstrapComplete();
    }, []);

    useEffect(() => {
      mediaQueryRef.current.addEventListener("change", handleMediaQueryChange);
      return () => mediaQueryRef.current.removeEventListener("change", handleMediaQueryChange);
    }, [mediaQueryRef]);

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

    function handleMediaQueryChange(e: MediaQueryListEvent) {
      setIsSmallScreen(e.matches);
      if (!e.matches) {
        setDrawerOpened(false); // Close drawer on larger screens
      }
    }

    const handleDrawerToggle = () => {
      setDrawerOpened(!drawerOpened);
    };

    const handleTabChange = (event: any) => {
      const newPath = event.detail.value;
      router.go({ path: newPath });
    };

    const handleNavClick = (path: string) => {
      router.go({ path: path });
      setDrawerOpened(false);
    };

    function getDisplayType() {
      return (isSmallScreen ? "icons" : "all");
    }

    function getEndIconClass() {
      return (isSmallScreen ? "oj-icon demo-appheader-avatar" : "oj-component-icon oj-button-menu-dropdown-icon");
    }

    if (isSmallScreen) {
      return (
        <div class="oj-web-applayout-body">
          <oj-c-drawer-layout start-opened={drawerOpened}>
            <div class="oj-web-applayout-page">
              <header role="banner" class="oj-web-applayout-header">
                <div class="oj-web-applayout-max-width oj-flex-bar oj-sm-align-items-center">
                  <div class="oj-flex-bar-start">
                    <oj-c-button
                      id="drawerToggleButton"
                      class="oj-button-lg"
                      onojAction={handleDrawerToggle}
                      chroming="borderless"
                      display="icons">
                      <span slot="startIcon" class="oj-web-applayout-offcanvas-icon"></span>
                      Application Navigation
                    </oj-c-button>
                  </div>
                  <div class="oj-flex-bar-middle oj-sm-align-items-baseline">
                    <img class="oj-icon demo-oracle-icon" title="Oracle Logo" alt="Oracle Logo" />
                    <h1 class="oj-sm-only-hide oj-web-applayout-header-title" title="Application Name">
                      {appName}
                    </h1>
                  </div>
                  <div class="oj-flex-bar-end">
                    <oj-toolbar>
                      <oj-menu-button id="userMenu" display={getDisplayType()} chroming="borderless">
                        <span>{userLogin}</span>
                        <span slot="endIcon" class={getEndIconClass()}></span>
                        <oj-menu id="menu1" slot="menu">
                          <oj-option id="pref" value="pref">Preferences</oj-option>
                          <oj-option id="help" value="help">Help</oj-option>
                          <oj-option id="about" value="about">About</oj-option>
                          <oj-option id="out" value="out">Sign Out</oj-option>
                        </oj-menu>
                      </oj-menu-button>
                    </oj-toolbar>
                  </div>
                </div>
              </header>

              <div role="main" class="oj-web-applayout-max-width oj-web-applayout-content">
                <RouterContentContainer currentRoute={currentRoute} />
              </div>

              <footer class="oj-web-applayout-footer" role="contentinfo">
                <Footer />
              </footer>
            </div>

            <div slot="start" class="drawer-content">
              <oj-navigation-list>
                <ul>
                  {navData.map((item) => (
                    <li key={item.itemKey}>
                      <a href="#" onClick={(e) => { e.preventDefault(); handleNavClick(item.itemKey); }}>
                        <span class={`${item.icon && 'class' in item.icon ? item.icon.class : ''} oj-sm-margin-2x-end`}></span>
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </oj-navigation-list>
            </div>
          </oj-c-drawer-layout>
        </div>
      );
    } else {
      return (
        <div class="oj-web-applayout-body">
          <div class="oj-web-applayout-page">
            <header role="banner" class="oj-web-applayout-header">
              <div class="oj-web-applayout-max-width oj-flex-bar oj-sm-align-items-center">
                <div class="oj-flex-bar-middle oj-sm-align-items-baseline">
                  <img class="oj-icon demo-oracle-icon" title="Oracle Logo" alt="Oracle Logo" />
                  <h1 class="oj-sm-only-hide oj-web-applayout-header-title" title="Application Name">
                    {appName}
                  </h1>
                </div>
                <div class="oj-flex-bar-end">
                  <oj-toolbar>
                    <oj-menu-button id="userMenu" display={getDisplayType()} chroming="borderless">
                      <span>{userLogin}</span>
                      <span slot="endIcon" class={getEndIconClass()}></span>
                      <oj-menu id="menu1" slot="menu">
                        <oj-option id="pref" value="pref">Preferences</oj-option>
                        <oj-option id="help" value="help">Help</oj-option>
                        <oj-option id="about" value="about">About</oj-option>
                        <oj-option id="out" value="out">Sign Out</oj-option>
                      </oj-menu>
                    </oj-menu-button>
                  </oj-toolbar>
                </div>
              </div>
              <div role="navigation" class="oj-web-applayout-max-width oj-web-applayout-navbar">
                <oj-c-tab-bar
                  id="navTabBar"
                  class="oj-md-condense oj-md-justify-content-flex-end"
                  data={navData}
                  selection={currentRoute}
                  onselectionChanged={handleTabChange}>
                </oj-c-tab-bar>
              </div>
            </header>

            <div role="main" class="oj-web-applayout-max-width oj-web-applayout-content">
              <RouterContentContainer currentRoute={currentRoute} />
            </div>
            <Footer />
          </div>
        </div>
      );
    }
  }
);