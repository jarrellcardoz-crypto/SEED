import { useState } from 'react'
import '../CSS files/App.css'
import React from 'react';
import { Link } from "react-router-dom"


const Footer = () => {
  return (
    <div>
<footer class="bg-gray-800 rounded-base shadow-xs">
    <div class="w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between">
      <span class="text-sm text-body sm:text-center">© 2026 <Link to="/" class="hover:underline">The SEED project</Link>. All Rights Reserved.
    </span>
    <ul class="flex flex-wrap items-center mt-3 text-sm font-medium text-body sm:mt-0">
        <li>
            <Link to="/#/about" class="hover:underline me-4 md:me-6">About</Link>
        </li>
        <li>
            <Link to="/" class="hover:underline me-4 md:me-6">Privacy Policy</Link>
        </li>
        <li>
            <Link to="/" class="hover:underline me-4 md:me-6">Licensing</Link>
        </li>
        <li>
            <Link to="/" class="hover:underline">Contact</Link>
        </li>
    </ul>
    </div>
    </footer>
    </div>
  );
};

export default Footer;

