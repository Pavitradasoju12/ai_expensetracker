const sizes = { sm: 'h-4 w-4', md: 'h-6 w-6', lg: 'h-10 w-10' };

const Spinner = ({ size = 'md' }) => (
    <div className={`${sizes[size]} animate-spin rounded-full border-2 border-transparent`}
        style={{ borderTopColor: '#06b6d4', borderRightColor: 'rgba(6,182,212,0.3)' }} />
);

export default Spinner;
