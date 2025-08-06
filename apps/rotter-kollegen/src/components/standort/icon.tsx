import dynamic from "next/dynamic";

const Icon = ({ name, ...props }) => {
    const LucideIcon = dynamic(() => import(`lucide-react`).then((mod) => mod[name]), {
        ssr: false, // Ensure this is client-side rendering for dynamic icon loading
        loading: () => <div>...</div>, // Optional: A loading state
    });
    return LucideIcon ? <LucideIcon {...props} /> : null;
};

export { Icon };
