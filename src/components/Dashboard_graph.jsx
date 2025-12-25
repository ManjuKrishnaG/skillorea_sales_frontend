import React, { useState, useEffect, useCallback, useMemo } from "react";
import * as Recharts from "recharts";

import {
  Line as RechartsLine,
  LineChart as RechartsLineChart,
  XAxis as RechartsXAxis,
  YAxis as RechartsYAxis,
  CartesianGrid as RechartsCartesianGrid,
  Tooltip as RechartsTooltip,
  Legend as RechartsLegend,
  ResponsiveContainer as RechartsResponsiveContainer,
} from "recharts";

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  ArcElement,
  BarElement,
  Tooltip,
  Legend,
} from "chart.js";
import { useDispatch, useSelector } from "react-redux";
import { vendors_added } from "../redux/mou/mouSlice";
import moment from "moment/moment";
import { FaSpinner } from "react-icons/fa";

const Dashboard_graph = () => {
  ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Tooltip,
    Legend
  );

  const currentDate = new Date();
  const currentYear = currentDate.getFullYear();
  const currentMonth = currentDate.getMonth();

  const monthNames = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const currentMonthName = monthNames[currentMonth];
  const [graphData, setGraphData] = useState({
    year: currentYear,
    month: currentMonthName,
  });

  const isFutureDate = (year, month) => {
    const yearNum = parseInt(year);
    const monthIndex = monthNames.indexOf(month);

    if (yearNum > currentYear) return true;
    if (yearNum === currentYear && monthIndex > currentMonth) return true;
    return false;
  };

  const dispatch = useDispatch();
  const { graph_data, graph_data_loading } = useSelector((state) => state.mou);

  useEffect(() => {
    dispatch(vendors_added(graphData));
  }, [graphData]);

  const studentYears = ["2025"];

  const groupedGraphData = useMemo(() => {
    const grouped = {};

    graph_data?.forEach((item) => {
      const date = moment(item.date);
      const year = date.format("YYYY");
      const month = date.format("MMM"); // Jan, Feb...
      const dayMonth = date.format("DD/MM"); // DD/MM format

      if (!grouped[year]) grouped[year] = {};
      if (!grouped[year][month]) grouped[year][month] = [];

      const existing = grouped[year][month].find((d) => d.date === dayMonth);
      if (existing) {
        existing.students += 1;
      } else {
        grouped[year][month].push({ date: dayMonth, students: 1 });
      }
    });

    // Sort each month's data by actual date ascending
    Object.keys(grouped).forEach((year) => {
      Object.keys(grouped[year]).forEach((month) => {
        grouped[year][month].sort((a, b) => {
          const [aDay, aMonth] = a.date.split("/").map(Number);
          const [bDay, bMonth] = b.date.split("/").map(Number);
          return aDay - bDay;
        });
      });
    });

    return grouped;
  }, [graph_data]);

  const getStudentCurrentData = useCallback(() => {
    if (!groupedGraphData[graphData.year]?.[graphData.month]) return [];
    return groupedGraphData[graphData.year][graphData.month];
  }, [groupedGraphData, graphData]);

  const handleStudentYearChange = (e) => {
    const selectedYear = e.target.value;
    setGraphData((prev) => ({
      ...prev,
      year: selectedYear,
    }));
  };
  const handleStudentMonthChange = (e) => {
    setGraphData((prev) => ({
      ...prev,
      month: e.target.value,
    }));
  };

  const allWithdrawalData = {
    2025: {
      Jan: [
        { day: "1", withdrawals: 20 },
        { day: "5", withdrawals: 35 },
        { day: "10", withdrawals: 28 },
        { day: "15", withdrawals: 42 },
        { day: "20", withdrawals: 38 },
        { day: "25", withdrawals: 45 },
        { day: "30", withdrawals: 52 },
      ],
      Feb: [
        { day: "1", withdrawals: 25 },
        { day: "5", withdrawals: 30 },
        { day: "10", withdrawals: 22 },
        { day: "15", withdrawals: 38 },
        { day: "20", withdrawals: 35 },
        { day: "25", withdrawals: 40 },
        { day: "28", withdrawals: 48 },
      ],
      Mar: [
        { day: "1", withdrawals: 30 },
        { day: "5", withdrawals: 42 },
        { day: "10", withdrawals: 38 },
        { day: "15", withdrawals: 45 },
        { day: "20", withdrawals: 52 },
        { day: "25", withdrawals: 48 },
        { day: "30", withdrawals: 55 },
      ],
    },
    2026: {
      Jan: [
        { day: "1", withdrawals: 18 },
        { day: "5", withdrawals: 32 },
        { day: "10", withdrawals: 25 },
        { day: "15", withdrawals: 40 },
        { day: "20", withdrawals: 35 },
        { day: "25", withdrawals: 42 },
        { day: "30", withdrawals: 48 },
      ],
      Feb: [
        { day: "1", withdrawals: 22 },
        { day: "5", withdrawals: 28 },
        { day: "10", withdrawals: 20 },
        { day: "15", withdrawals: 35 },
        { day: "20", withdrawals: 32 },
        { day: "25", withdrawals: 38 },
        { day: "28", withdrawals: 45 },
      ],
      Mar: [
        { day: "1", withdrawals: 28 },
        { day: "5", withdrawals: 38 },
        { day: "10", withdrawals: 35 },
        { day: "15", withdrawals: 42 },
        { day: "20", withdrawals: 48 },
        { day: "25", withdrawals: 45 },
        { day: "30", withdrawals: 52 },
      ],
      Apr: [
        { day: "1", withdrawals: 15 },
        { day: "5", withdrawals: 28 },
        { day: "10", withdrawals: 22 },
        { day: "15", withdrawals: 35 },
        { day: "20", withdrawals: 30 },
        { day: "25", withdrawals: 38 },
        { day: "30", withdrawals: 42 },
      ],
      May: [
        { day: "1", withdrawals: 35 },
        { day: "5", withdrawals: 45 },
        { day: "10", withdrawals: 42 },
        { day: "15", withdrawals: 55 },
        { day: "20", withdrawals: 52 },
        { day: "25", withdrawals: 58 },
        { day: "30", withdrawals: 62 },
      ],
      Jun: [
        { day: "1", withdrawals: 25 },
        { day: "5", withdrawals: 35 },
        { day: "10", withdrawals: 30 },
        { day: "15", withdrawals: 42 },
        { day: "20", withdrawals: 38 },
        { day: "25", withdrawals: 45 },
        { day: "30", withdrawals: 50 },
      ],
      Jul: [
        { day: "1", withdrawals: 30 },
        { day: "5", withdrawals: 38 },
        { day: "10", withdrawals: 35 },
        { day: "15", withdrawals: 45 },
        { day: "20", withdrawals: 42 },
        { day: "25", withdrawals: 48 },
        { day: "30", withdrawals: 52 },
      ],
      Aug: [
        { day: "1", withdrawals: 32 },
        { day: "5", withdrawals: 40 },
        { day: "10", withdrawals: 38 },
        { day: "15", withdrawals: 48 },
        { day: "20", withdrawals: 45 },
        { day: "25", withdrawals: 52 },
        { day: "30", withdrawals: 55 },
      ],
    },
  };

  const [selectedYear, setSelectedYear] = useState("2025");
  const [selectedMonth, setSelectedMonth] = useState("Jan");

  const years = Object.keys(allWithdrawalData);
  const months = Object.keys(allWithdrawalData[selectedYear] || {});

  const getCurrentData = () => {
    return allWithdrawalData[selectedYear]?.[selectedMonth] || [];
  };

  const isYearInFuture = (year) => {
    return parseInt(year) > parseInt(currentYear);
  };

  const isMonthInFuture = (month, year) => {
    if (year !== currentYear) {
      return parseInt(year) > parseInt(currentYear);
    }

    const monthIndex = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ].indexOf(month);
    const currentMonthIndex = [
      "Jan",
      "Feb",
      "Mar",
      "Apr",
      "May",
      "Jun",
      "Jul",
      "Aug",
      "Sep",
      "Oct",
      "Nov",
      "Dec",
    ].indexOf(currentMonth);

    return monthIndex > currentMonthIndex;
  };

  const handleYearChange = (e) => {
    const newYear = e.target.value;
    if (isYearInFuture(newYear)) return; // Prevent selecting future years

    setSelectedYear(newYear);

    // Reset month to first available month in the new year that's not in the future
    // const availableMonths = Object.keys(allWithdrawalData[newYear] || {});
    // const validMonths = availableMonths.filter(
    //   (month) => !isMonthInFuture(month, newYear)
    // );

    if (validMonths.length > 0) {
      setSelectedMonth(validMonths[0]);
    }
  };

  const handleMonthChange = (e) => {
    const newMonth = e.target.value;
    if (isMonthInFuture(newMonth, selectedYear)) return; // Prevent selecting future months

    setSelectedMonth(newMonth);
  };

  return (
    <>
      <div className="my-4">
        {/* Summary Cards */}

        <p className="fw-bold text-uppercase" style={{ color: '#070759' }}>statistics</p>
        {/* Charts Section */}
        <div className="row mt-4">
          <div className="col-xl-6 col-lg-6 col-md-12 mb-3">
            <div
              className="card shadow-sm border-0 p-3"
              style={{ backgroundColor: "#fafaff" }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="mb-0">Total MOU Counts</h6>
                <div className="d-flex gap-2">
                  <select
                    value={graphData?.month}
                    onChange={handleStudentYearChange}
                    className="form-select form-select-sm"
                    style={{ width: "auto", minWidth: "80px" }}
                  >
                    {studentYears.map((year) => (
                      <option
                        key={year}
                        value={year}
                        // disabled={parseInt(year) > currentYear}
                        style={{
                          color:
                            parseInt(year) > currentYear
                              ? "#6c757d"
                              : "inherit",
                          backgroundColor:
                            parseInt(year) > currentYear
                              ? "#f8f9fa"
                              : "inherit",
                        }}
                      >
                        {year}
                      </option>
                    ))}
                  </select>
                  <select
                    value={graphData?.month}
                    onChange={handleStudentMonthChange}
                    className="form-select form-select-sm"
                    style={{ width: "auto", minWidth: "80px" }}
                  >
                    {monthNames.map((month) => (
                      <option
                        key={month}
                        value={month}
                        disabled={isFutureDate(graphData?.year, month)}
                        style={{
                          color: isFutureDate(graphData?.year, month)
                            ? "#6c757d"
                            : "inherit",
                          backgroundColor: isFutureDate(graphData?.year, month)
                            ? "#f8f9fa"
                            : "inherit",
                        }}
                      >
                        {month}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div
                style={{ width: "100%", height: "300px", position: "relative" }}
              >
                {graph_data_loading ? (
                  <div className="absolute inset-0 flex items-center justify-center text-gray-500">
                    <FaSpinner className="animate-spin mx-2" />

                  </div>
                ) : (
                  <RechartsResponsiveContainer width="100%" height="100%">
                    <RechartsLineChart
                      data={
                        getStudentCurrentData().length === 0
                          ? [{ date: "", students: 0 }] // dummy data for empty graph
                          : getStudentCurrentData()
                      }
                    >
                      <RechartsCartesianGrid strokeDasharray="3 3" stroke="#e3e6f0" />
                      <RechartsXAxis dataKey="date" stroke="#858796" fontSize={12} />
                      <RechartsYAxis stroke="#858796" fontSize={12} domain={[0, 'dataMax + 1']} allowDecimals={false} />
                      <RechartsTooltip
                        contentStyle={{
                          backgroundColor: "#fff",
                          border: "1px solid #e3e6f0",
                          borderRadius: "0.35rem",
                          boxShadow: "0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15)",
                        }}
                      />
                      <RechartsLegend />
                      <RechartsLine
                        type="monotone"
                        dataKey="students"
                        stroke="#4e73df"
                        strokeWidth={2}
                        dot={{ fill: "#4e73df", strokeWidth: 2, r: 4 }}
                        activeDot={{ r: 6, stroke: "#4e73df", strokeWidth: 2 }}
                        name="Total Mou Counts"
                      />
                      {getStudentCurrentData().length === 0 && (
                        <text
                          x="50%"
                          y="50%"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          fill="#9ca3af"
                        >
                          No data
                        </text>
                      )}
                    </RechartsLineChart>
                  </RechartsResponsiveContainer>
                )}

              </div>
            </div>
          </div>
          {/* <div className="col-xl-6 col-lg-6 col-md-12 mb-3">
            <div
              className="card shadow-sm border-0 p-3"
              style={{ backgroundColor: "#fafaff" }}
            >
              <div className="d-flex justify-content-between align-items-center mb-3">
                <h6 className="mb-0">Total Withdrawals</h6>
                <div className="d-flex gap-2">
                  <select
                    value={selectedYear}
                    onChange={handleYearChange}
                    className="form-select form-select-sm"
                    style={{ width: "auto", minWidth: "80px" }}
                  >
                    {years.map((year) => (
                      <option
                        key={year}
                        value={year}
                        disabled={isYearInFuture(year)}
                        style={{
                          color: isYearInFuture(year) ? "#6c757d" : "inherit",
                          backgroundColor: isYearInFuture(year)
                            ? "#f8f9fa"
                            : "inherit",
                        }}
                      >
                        {year}
                      </option>
                    ))}
                  </select>
                  <select
                    value={selectedMonth}
                    onChange={handleMonthChange}
                    className="form-select form-select-sm"
                    style={{ width: "auto", minWidth: "80px" }}
                  >
                    {months.map((month) => (
                      <option
                        key={month}
                        value={month}
                        disabled={isMonthInFuture(month, selectedYear)}
                        style={{
                          color: isMonthInFuture(month, selectedYear)
                            ? "#6c757d"
                            : "inherit",
                          backgroundColor: isMonthInFuture(month, selectedYear)
                            ? "#f8f9fa"
                            : "inherit",
                        }}
                      >
                        {month}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div style={{ width: "100%", height: "300px" }}>
                <Recharts.ResponsiveContainer width="100%" height="100%">
                  <Recharts.LineChart data={getCurrentData()}>
                    <Recharts.CartesianGrid
                      strokeDasharray="3 3"
                      stroke="#e3e6f0"
                    />
                    <Recharts.XAxis
                      dataKey="day"
                      stroke="#858796"
                      fontSize={12}
                    />
                    <Recharts.YAxis stroke="#858796" fontSize={12} />
                    <Recharts.Tooltip
                      contentStyle={{
                        backgroundColor: "#fff",
                        border: "1px solid #e3e6f0",
                        borderRadius: "0.35rem",
                        boxShadow: "0 0.15rem 1.75rem 0 rgba(58, 59, 69, 0.15)",
                      }}
                    />
                    <Recharts.Legend />
                    <Recharts.Line
                      type="monotone"
                      dataKey="withdrawals"
                      stroke="#1cc88a"
                      strokeWidth={2}
                      dot={{ fill: "#1cc88a", strokeWidth: 2, r: 4 }}
                      activeDot={{ r: 6, stroke: "#1cc88a", strokeWidth: 2 }}
                      name="Withdrawals"
                    />
                  </Recharts.LineChart>
                </Recharts.ResponsiveContainer>
              </div>
            </div>
          </div> */}
        </div>
      </div>
    </>
  );
};
export default Dashboard_graph;
