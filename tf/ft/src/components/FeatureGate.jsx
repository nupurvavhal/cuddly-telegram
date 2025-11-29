import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import UpgradeModal from './UpgradeModal';

/**
 * FeatureGate Component
 * Wraps premium features and shows upgrade modal for free users
 * 
 * Usage:
 * <FeatureGate feature="bill-negotiation-auto">
 *   <BillNegotiationContent />
 * </FeatureGate>
 */

const FeatureGate = ({ feature, children, fallback = null }) => {
    const { user, hasFeatureAccess, accessFeature } = useAuth();
    const [showUpgradeModal, setShowUpgradeModal] = useState(false);

    // Check if user has access to this feature
    const hasAccess = hasFeatureAccess(feature);

    // If user has access, track usage and render children
    if (hasAccess) {
        // Track feature access
        accessFeature(feature);
        return <>{children}</>;
    }

    // If no access, show upgrade prompt or fallback
    const handleUpgradeClick = () => {
        setShowUpgradeModal(true);
    };

    return (
        <>
            {fallback || (
                <div className="glass-card p-8 text-center border-2 border-amber-500/30">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-tr from-amber-500 to-orange-500 mb-4">
                        <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">
                        Premium Feature
                    </h3>
                    <p className="text-slate-400 mb-6 max-w-md mx-auto">
                        This feature is available exclusively for FinTwin Pro subscribers.
                        Upgrade now to unlock autonomous financial agents and advanced tools.
                    </p>
                    <button
                        onClick={handleUpgradeClick}
                        className="btn-primary px-8 py-3 text-lg font-semibold"
                    >
                        Upgrade to Pro
                    </button>
                </div>
            )}

            <UpgradeModal
                isOpen={showUpgradeModal}
                onClose={() => setShowUpgradeModal(false)}
                featureName={feature}
            />
        </>
    );
};

export default FeatureGate;
