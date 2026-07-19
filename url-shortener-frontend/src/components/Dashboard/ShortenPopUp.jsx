import React from 'react'
import CreateNewShorten from './CreateNewShorten';

const ShortenPopUp = ({ open, setOpen, refetch}) => {

    const handleClose = () => {
        setOpen(false);
    };

  return open ? (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      onClick={handleClose}
    >
      <div className="w-full max-w-[90vw]" onClick={(e) => e.stopPropagation()}>
        <CreateNewShorten setOpen={setOpen} refetch={refetch} />
      </div>
    </div>
  ) : null
}

export default ShortenPopUp;