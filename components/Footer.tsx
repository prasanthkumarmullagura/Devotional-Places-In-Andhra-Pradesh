
import React from 'react';
import Wave from './Wave';

const Footer: React.FC = () => {
    return (
        <footer className="relative mt-auto">
            <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] transform rotate-180">
                <Wave color="fill-brand-red" />
            </div>
        </footer>
    );
};

export default Footer;
