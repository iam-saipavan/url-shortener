import dayjs from 'dayjs';
import React, { useEffect, useState } from 'react'
import CopyToClipboard from 'react-copy-to-clipboard';
import { FaExternalLinkAlt, FaRegCalendarAlt } from 'react-icons/fa';
import { IoCopy } from 'react-icons/io5';
import { LiaCheckSolid } from 'react-icons/lia';
import { MdAnalytics, MdOutlineAdsClick } from 'react-icons/md';
import api from '../../api/api';
import { Link, useNavigate } from 'react-router-dom';
import { useStoreContext } from '../../contextApi/ContextApi';
import { Hourglass } from 'react-loader-spinner';
import Graph from './Graph';

const ShortenItem = ({ originalUrl, shortUrl, clickCount, createdDate }) => {
    const { token } = useStoreContext();
    const navigate = useNavigate();
    const [isCopied, setIsCopied] = useState(false);
    const [analyticToggle, setAnalyticToggle] = useState(false);
    const [loader, setLoader] = useState(false);
    const [selectedUrl, setSelectedUrl] = useState("");
    const [analyticsData, setAnalyticsData] = useState([]);

    const frontUrl = import.meta.env.VITE_REACT_FRONT_END_URL || window.location.origin;
    const subDomain = frontUrl.replace(/^https?:\/\//, "");

    const analyticsHandler = (shortUrl) => {
        if (!analyticToggle) {
            setSelectedUrl(shortUrl);
        }
        setAnalyticToggle(!analyticToggle);
    }

    const fetchMyShortUrl = async () => {
        setLoader(true);
        try {
            const startDate = new Date();
            startDate.setDate(startDate.getDate() - 30);
            const endDate = new Date();
            const formatDateTime = (date) => {
                const year = date.getFullYear();
                const month = String(date.getMonth() + 1).padStart(2, "0");
                const day = String(date.getDate()).padStart(2, "0");
                const hours = String(date.getHours()).padStart(2, "0");
                const minutes = String(date.getMinutes()).padStart(2, "0");
                const seconds = String(date.getSeconds()).padStart(2, "0");
                return `${year}-${month}-${day}T${hours}:${minutes}:${seconds}`;
            };

             const { data } = await api.get(`/api/urls/analytics/${selectedUrl}?startDate=${formatDateTime(startDate)}&endDate=${formatDateTime(endDate)}`, {
                        headers: {
                          "Content-Type": "application/json",
                          Accept: "application/json",
                          Authorization: "Bearer " + token,
                        },
                      });
            setAnalyticsData(data);
            setSelectedUrl("");
            console.log(data);
            
        } catch (error) {
            navigate("/error");
            console.log(error);
        } finally {
            setLoader(false);
        }
    }


    useEffect(() => {
        if (selectedUrl) {
            fetchMyShortUrl();
        }
    }, [selectedUrl]);

  return (
    <div className={`bg-slate-100 shadow-lg border border-dotted  border-slate-500 px-6 sm:py-1 py-3 rounded-md  transition-all duration-100 `}>
    <div className={`flex sm:flex-row flex-col  sm:justify-between w-full sm:gap-0 gap-5 py-5 `}>
      <div className="flex-1 sm:space-y-1 max-w-full overflow-x-auto overflow-y-hidden ">
        <div className="text-slate-900 pb-1 sm:pb-0   flex items-center gap-2 ">
            {/* <a href={`${import.meta.env.VITE_REACT_SUBDOMAIN}/${shortUrl}`}
                target="_blank"
                className=" text-[17px]  font-montserrat font-[600] text-linkColor ">
                {subDomain + "/" + `${shortUrl}`}
            </a> */}

            <Link
              target='_'
              className='text-[17px]  font-montserrat font-[600] text-linkColor'
                to={frontUrl + "/s/" + `${shortUrl}`}>
                  {subDomain + "/s/" + `${shortUrl}`}
            </Link>
            <FaExternalLinkAlt className="text-linkColor" />
            </div>

        <div className="flex items-center gap-1 ">
            <h3 className=" text-slate-700 font-[400] text-[17px] ">
              {originalUrl}
            </h3>
          </div>

          <div className="flex   items-center gap-8 pt-6 ">
            <div className="flex gap-1  items-center font-semibold  text-green-800">
              <span>
                <MdOutlineAdsClick className="text-[22px] me-1" />
              </span>
              <span className="text-[16px]">{clickCount}</span>
              <span className="text-[15px] ">
                {clickCount === 0 || clickCount === 1 ? "Click" : "Clicks"}
              </span>
            </div>

            <div className="flex items-center gap-2 font-semibold text-lg text-slate-800">
              <span>
                <FaRegCalendarAlt />
              </span>
              <span className="text-[17px]">
                {dayjs(createdDate).format("MMM DD, YYYY")}
              </span>
            </div>
            </div>
        </div>

        <div className="flex  flex-1  sm:justify-end items-center gap-4">
            <CopyToClipboard
                onCopy={() => setIsCopied(true)}
                text={`${frontUrl + "/s/" + `${shortUrl}`}`}
            >
                <div className="flex cursor-pointer gap-1 items-center bg-rose-700 py-2 font-semibold shadow-md shadow-slate-500 px-6 rounded-md text-white ">
                  <button>{isCopied ? "Copied" : "Copy"}</button>
                  {isCopied ? (
                    <LiaCheckSolid className="text-md" />
                  ) : (
                    <IoCopy className="text-md" />
                  )}
                </div>
            </CopyToClipboard>

            <div
                onClick={() => analyticsHandler(shortUrl)}
                className="flex cursor-pointer gap-1 items-center bg-rose-700 py-2 font-semibold shadow-md shadow-slate-500 px-6 rounded-md text-white "
            >
                <button>Analytics</button>
                <MdAnalytics className="text-md" />
          </div>
          </div>
        </div>
    <React.Fragment>
        <div className={`${analyticToggle ? "block" : "hidden"} w-full sm:mt-0 mt-5`}>
          <div className="bg-white border border-slate-200 shadow-sm rounded-2xl overflow-hidden">
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3 p-5 border-b border-slate-200 bg-slate-50">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                  Analytics box
                </p>
                <h2 className="text-xl font-bold text-slate-900">
                  Link performance overview
                </h2>
              </div>
              <div className="inline-flex items-center gap-2 rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                <MdAnalytics className="text-lg" />
                <span>Last 30 days</span>
              </div>
            </div>

            <div className="p-5">
              {loader ? (
                <div className="min-h-[280px] flex justify-center items-center w-full">
                  <div className="flex flex-col items-center gap-1">
                    <Hourglass
                      visible={true}
                      height="50"
                      width="50"
                      ariaLabel="hourglass-loading"
                      wrapperStyle={{}}
                      wrapperClass=""
                      colors={['#306cce', '#72a1ed']}
                    />
                    <p className="text-slate-700">Please wait while analytics load...</p>
                  </div>
                </div>
              ) : (
                <>
                  {analyticsData.length === 0 ? (
                    <div className="flex min-h-[240px] flex-col justify-center items-center text-center gap-3 rounded-xl border border-dashed border-slate-200 p-8">
                      <h1 className="text-slate-800 font-semibold text-lg">
                        No analytics available yet
                      </h1>
                      <p className="max-w-xl text-sm text-slate-600">
                        Share your short link to gather clicks, referrals, and location data. The analytics box will update once traffic is recorded.
                      </p>
                    </div>
                  ) : (
                    <Graph graphData={analyticsData} />
                  )}
                </>
              )}
            </div>
          </div>
        </div>
    </React.Fragment>
    </div>
  )
}

export default ShortenItem