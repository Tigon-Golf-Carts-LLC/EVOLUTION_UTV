import { useEffect, useRef } from 'react';
import { useLocation } from 'wouter';
import { trackPageView } from '../lib/analytics';

// Hook to automatically track page views when routes change
export const useAnalytics = () => {
  const [location] = useLocation();
  const prevLocationRef = useRef<string>(location);
  
  useEffect(() => {
    // Track page view when location changes
    if (location !== prevLocationRef.current) {
      // Get page title from document or create meaningful title
      const pageTitle = document.title || getPageTitleFromPath(location);
      
      // Track the page view
      trackPageView(location, pageTitle);
      
      // Update the ref
      prevLocationRef.current = location;
      
      // Scroll to top on route change
      window.scrollTo(0, 0);
    }
  }, [location]);

  return location;
};

// Helper function to generate meaningful page titles from paths
const getPageTitleFromPath = (path: string): string => {
  const pathSegments = path.split('/').filter(Boolean);
  
  if (pathSegments.length === 0) {
    return 'EVolution UTV - Utility Task Vehicles';
  }
  
  // Handle specific routes
  switch (pathSegments[0]) {
    case 'inventory':
      if (pathSegments[1]) {
        return `${pathSegments[1].replace('-', ' ')} Vehicles - EVolution UTV`;
      }
      return 'Vehicle Inventory - EVolution UTV';
    
    case 'vehicles':
      if (pathSegments[1]) {
        return `${pathSegments[1].replace(/-/g, ' ')} - EVolution UTV`;
      }
      return 'Vehicles - EVolution UTV';
    
    case 'dealerships':
      return 'Find Dealers - EVolution UTV';
    
    case 'states':
      if (pathSegments[1]) {
        return `${pathSegments[1].replace(/-/g, ' ')} Dealers - EVolution UTV`;
      }
      return 'State Dealers - EVolution UTV';
    
    case 'financing':
      return 'Vehicle Financing - EVolution UTV';
    
    case 'contact':
      return 'Contact Us - EVolution UTV';
    
    case 'faq':
      return 'Frequently Asked Questions - EVolution UTV';
    
    case 'usa':
      return 'USA Coverage - EVolution UTV';
    
    case 'add-dealership':
      return 'Become a Dealer - EVolution UTV';
    
    case 'thank-you':
      return 'Thank You - EVolution UTV';
    
    case 'privacy-policy':
      return 'Privacy Policy - EVolution UTV';
    
    case 'terms-of-service':
      return 'Terms of Service - EVolution UTV';
    
    case 'ethics-policy':
      return 'Ethics Policy - EVolution UTV';
    
    default:
      // Capitalize and format unknown paths
      return `${pathSegments[0].replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())} - EVolution UTV`;
  }
};

// Analytics context hook for triggering events
export const useAnalyticsEvents = () => {
  return {
    trackVehicleInterest: (vehicleName: string, vehiclePrice: number, action: string) => {
      import('../lib/analytics').then(({ trackVehicleInterest }) => {
        trackVehicleInterest(vehicleName, vehiclePrice, action);
      });
    },
    
    trackContactForm: (formType: string, vehicleName?: string) => {
      import('../lib/analytics').then(({ trackContactForm }) => {
        trackContactForm(formType, vehicleName);
      });
    },
    
    trackFinancingCalculator: (vehiclePrice: number, monthlyPayment: number, creditScore: string) => {
      import('../lib/analytics').then(({ trackFinancingCalculator }) => {
        trackFinancingCalculator(vehiclePrice, monthlyPayment, creditScore);
      });
    },
    
    trackDealerSearch: (state: string, city?: string) => {
      import('../lib/analytics').then(({ trackDealerSearch }) => {
        trackDealerSearch(state, city);
      });
    },
    
    trackExternalLink: (url: string, vehicleName: string) => {
      import('../lib/analytics').then(({ trackExternalLink }) => {
        trackExternalLink(url, vehicleName);
      });
    },
    
    trackPhoneCall: (phoneNumber: string, source: string) => {
      import('../lib/analytics').then(({ trackPhoneCall }) => {
        trackPhoneCall(phoneNumber, source);
      });
    },
    
    trackVehicleView: (vehicle: any) => {
      import('../lib/analytics').then(({ trackVehicleView }) => {
        trackVehicleView(vehicle);
      });
    },
    
    trackSiteSearch: (searchTerm: string, resultCount: number) => {
      import('../lib/analytics').then(({ trackSiteSearch }) => {
        trackSiteSearch(searchTerm, resultCount);
      });
    },
    
    trackConversion: (conversionType: string, value?: number, vehicleName?: string) => {
      import('../lib/analytics').then(({ trackConversion }) => {
        trackConversion(conversionType, value, vehicleName);
      });
    }
  };
};