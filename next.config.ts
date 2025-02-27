import type { NextConfig } from "next";

/** @type {import('next').NextConfig} */
const nextConfig: NextConfig = {
   // Configuration de l'alias @/*
   webpack: (config) => {
    config.resolve.alias['@'] = __dirname;
    return config;
  },

  pageExtensions: ['ts', 'tsx'],
};

export default nextConfig;
