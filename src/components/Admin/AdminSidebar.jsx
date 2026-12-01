import React from 'react';
import { Sidebar, Menu, MenuItem, SubMenu } from 'react-pro-sidebar';
import { Link } from 'react-router-dom';
import { FaTachometerAlt, FaQuestionCircle, FaTag } from 'react-icons/fa';
import { AiFillProduct } from 'react-icons/ai';
import { CgWebsite } from 'react-icons/cg';
import '../../assets/Admin.css';
import { RiCustomerServiceFill } from 'react-icons/ri';
import { IoStorefrontSharp } from 'react-icons/io5';
import { SlCalender } from 'react-icons/sl';
import { MdOutlineLocalGroceryStore } from 'react-icons/md';

/*
  Sidebar palette — designed to pair with #65b5af header
  ─────────────────────────────────────────────────────────
  Sidebar bg      : #0f2d2f  (deep brand dark — high contrast against mint header)
  Submenu bg      : #0a2224  (slightly darker for depth)
  Text            : #a8c9cb  (desaturated teal-gray — readable, not harsh)
  Icon            : #65b5af  (SAME mint as header → visual bridge)
  Hover bg        : rgba(101,181,175,0.12)  (soft mint wash)
  Hover text/icon : #ffffff
  Active bg       : #65b5af  (SAME mint as header → selected = "header colour")
  Active text     : #0f2d2f  (dark on mint — high contrast, 7:1 ratio)
  Active border   : #0f2d2f  (reinforces the dark brand on the mint strip)
  ─────────────────────────────────────────────────────────
  Result: #65b5af appears in header BG and sidebar active/icons —
  the two surfaces feel like one cohesive design system.
*/

const SB = '#0f2d2f';
const SB_SUB = '#0a2224';
const SB_HOVER = 'rgba(101,181,175,0.12)';
const MINT = '#65b5af';
const TEXT = '#a8c9cb';
const WHITE = '#ffffff';

const SidebarComponent = ({ isSidebarCollapsed }) => {
  return (
    <Sidebar
      collapsed={isSidebarCollapsed}
      width="250px"
      collapsedWidth="72px"
      style={{
        height: '100vh',
        position: 'fixed',
        top: 0,
        left: 0,
        zIndex: 1000,
        borderRight: 'none',
        overflowX: 'hidden',
      }}
      rootStyles={{
        color: TEXT,
        backgroundColor: SB,
        ['& > div']: { backgroundColor: SB },
      }}
    >
      {/* Logo spacer — same 64px height as header */}
      <div
        style={{
          height: 64,
          display: 'flex',
          alignItems: 'center',
          justifyContent: isSidebarCollapsed ? 'center' : 'flex-start',
          padding: isSidebarCollapsed ? '0' : '0 18px',
          borderBottom: `1px solid rgba(101,181,175,0.18)`,
          flexShrink: 0,
          backgroundColor: SB,
        }}
      >
        {isSidebarCollapsed ? (
          /* Collapsed: mint circle badge */
          <span
            style={{
              width: 36,
              height: 36,
              borderRadius: '50%',
              backgroundColor: MINT,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              color: SB,
              fontWeight: 800,
              fontSize: 16,
              letterSpacing: 0,
              flexShrink: 0,
              boxShadow: `0 0 0 3px rgba(101,181,175,0.25)`,
            }}
          >
            K
          </span>
        ) : (
          /* Expanded: brand name in mint + dark text */
          <Link
            to="/admin-dashboard"
            style={{ textDecoration: 'none', display: 'flex', alignItems: 'center', gap: 8 }}
          >
            <span
              style={{
                width: 34,
                height: 34,
                borderRadius: '50%',
                backgroundColor: MINT,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: SB,
                fontWeight: 800,
                fontSize: 15,
                flexShrink: 0,
              }}
            >
              K
            </span>
            <span
              style={{
                color: WHITE,
                fontSize: 16,
                fontWeight: 700,
                letterSpacing: 1.5,
                textTransform: 'uppercase',
              }}
            >
              Kempsey
            </span>
          </Link>
        )}
      </div>

      <Menu
        menuItemStyles={{
          button: ({ level, active }) => ({
            color: active ? SB : TEXT,
            backgroundColor: active ? MINT : 'transparent',
            paddingTop: 10,
            paddingBottom: 10,
            fontSize: 13.5,
            fontWeight: active ? 600 : 400,
            borderLeft: active ? `3px solid ${SB}` : '3px solid transparent',
            transition: 'background-color 0.18s ease, color 0.18s ease',
            '&:hover': {
              backgroundColor: active ? MINT : SB_HOVER,
              color: active ? SB : WHITE,
            },
          }),
          icon: ({ active }) => ({
            color: active ? SB : MINT,
            minWidth: 36,
            transition: 'color 0.18s ease',
          }),
          subMenuContent: {
            backgroundColor: SB_SUB,
          },
          label: {
            fontSize: 13.5,
          },
        }}
      >
        <MenuItem icon={<FaTachometerAlt />} component={<Link to="/admin-dashboard" />}>
          Dashboard
        </MenuItem>

        <SubMenu label="Products" icon={<AiFillProduct />}>
          <MenuItem component={<Link to="/admin-dashboard/products" />}>View All</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/products/add" />}>Add Product</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/products/categories" />}>Categories</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/products/filters" />}>Filtering</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/products/brands" />}>Brands</MenuItem>
        </SubMenu>

        <SubMenu label="Storefront" icon={<CgWebsite />}>
          <MenuItem component={<Link to="/admin-dashboard/storefront/carousel" />}>Home Carousel</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/storefront/home-content" />}>Home Content</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/storefront/about-us-content" />}>About Us</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/storefront/site-content" />}>Site Content</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/storefront/workshop-content" />}>Workshop</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/storefront/customer-service-content" />}>Customer Service</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/storefront/contact-us-content" />}>Contact Us</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/storefront/faq-content" />}>FAQ Content</MenuItem>
        </SubMenu>

        <SubMenu label="FAQs" icon={<FaQuestionCircle />}>
          <MenuItem component={<Link to="/admin-dashboard/faq-categories" />}>FAQ Categories</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/faqs" />}>View FAQs</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/faqs/add" />}>Add FAQ</MenuItem>
        </SubMenu>

        <SubMenu label="Servicing" icon={<RiCustomerServiceFill />}>
          <MenuItem component={<Link to="/admin-dashboard/services" />}>Services</MenuItem>
        </SubMenu>

        <SubMenu label="Stores" icon={<IoStorefrontSharp />}>
          <MenuItem component={<Link to="/admin-dashboard/stores" />}>View</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/stores/add" />}>Add Store</MenuItem>
        </SubMenu>

        <MenuItem icon={<SlCalender />} component={<Link to="/admin-dashboard/bookings" />}>
          Bookings
        </MenuItem>

        <SubMenu label="Marketing" icon={<FaTag />}>
          <MenuItem component={<Link to="/admin-dashboard/marketing/coupons" />}>Coupons</MenuItem>
          <MenuItem component={<Link to="/admin-dashboard/marketing/shipping" />}>Shipping</MenuItem>
        </SubMenu>

        <MenuItem icon={<MdOutlineLocalGroceryStore />} component={<Link to="/admin-dashboard/orders" />}>
          Orders
        </MenuItem>
      </Menu>
    </Sidebar>
  );
};

export default SidebarComponent;
