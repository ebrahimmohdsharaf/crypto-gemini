
import React, { useEffect, useRef, useState } from 'react';
import { createChart, ColorType, IChartApi, ISeriesApi, UTCTimestamp, CrosshairMode, LineStyle } from 'lightweight-charts';
import type { PriceHistoryPoint } from '../types';

interface PriceChartProps {
    data: PriceHistoryPoint[];
}

const formatCurrency = (value: number) => {
    return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
        minimumFractionDigits: 2,
        maximumFractionDigits: value < 1 ? 8 : 2,
    }).format(value);
};

export const PriceChart: React.FC<PriceChartProps> = ({ data }) => {
    const chartContainerRef = useRef<HTMLDivElement>(null);
    const chartRef = useRef<IChartApi | null>(null);
    const areaSeriesRef = useRef<ISeriesApi<'Area'> | null>(null);
    const rsiSeriesRef = useRef<ISeriesApi<'Line'> | null>(null);
    const [hoveredData, setHoveredData] = useState<{ price: any; rsi: any } | null>(null);

    useEffect(() => {
        if (!chartContainerRef.current) return;

        const chart = createChart(chartContainerRef.current, {
            layout: {
                background: { type: ColorType.Solid, color: '#161B22' },
                textColor: '#D1D5DB',
            },
            grid: {
                vertLines: { color: '#30363D' },
                horzLines: { color: '#30363D' },
            },
            width: chartContainerRef.current.clientWidth,
            height: chartContainerRef.current.clientHeight,
            timeScale: {
                timeVisible: true,
                secondsVisible: false,
                borderColor: '#4B5563',
            },
            rightPriceScale: {
                borderColor: '#4B5563',
            },
            crosshair: {
                mode: CrosshairMode.Normal,
            },
            handleScroll: true,
            handleScale: true,
        });
        chartRef.current = chart;

        const areaSeries = chart.addAreaSeries({
            lineColor: '#3B82F6',
            topColor: 'rgba(59, 130, 246, 0.7)',
            bottomColor: 'rgba(59, 130, 246, 0)',
            lineWidth: 2,
        });
        areaSeriesRef.current = areaSeries;

        const rsiSeries = chart.addLineSeries({
            color: '#A78BFA',
            lineWidth: 2,
            priceScaleId: 'rsi',
            priceFormat: {
                type: 'price',
                precision: 2,
                minMove: 0.01,
            },
        });
        chart.priceScale('rsi').applyOptions({
            scaleMargins: {
                top: 0.8,
                bottom: 0,
            },
            borderColor: '#4B5563',
        });
        rsiSeriesRef.current = rsiSeries;
        
        // Add Overbought and Oversold lines for RSI
        rsiSeries.createPriceLine({
            price: 70,
            color: '#EF4444', // accent-red
            lineWidth: 1,
            lineStyle: LineStyle.Dashed,
            axisLabelVisible: true,
            title: 'Overbought',
        });

        rsiSeries.createPriceLine({
            price: 30,
            color: '#22C55E', // accent-green
            lineWidth: 1,
            lineStyle: LineStyle.Dashed,
            axisLabelVisible: true,
            title: 'Oversold',
        });


        chart.subscribeCrosshairMove(param => {
            if (
                !param.time ||
                param.point === undefined ||
                param.point.x < 0 ||
                param.point.x > chartContainerRef.current!.clientWidth ||
                param.point.y < 0 ||
                param.point.y > chartContainerRef.current!.clientHeight
            ) {
                setHoveredData(null);
                return;
            }

            if (param.seriesData.size > 0) {
                const priceData = param.seriesData.get(areaSeriesRef.current!);
                const rsiData = param.seriesData.get(rsiSeriesRef.current!);
                setHoveredData({ price: priceData, rsi: rsiData });
            } else {
                setHoveredData(null);
            }
        });

        const handleResize = () => {
            chart.applyOptions({ width: chartContainerRef.current!.clientWidth });
        };
        window.addEventListener('resize', handleResize);

        return () => {
            window.removeEventListener('resize', handleResize);
            chart.remove();
        };
    }, []);

    useEffect(() => {
        if (!areaSeriesRef.current || !rsiSeriesRef.current || data.length === 0) return;

        const priceData = data.map(d => ({
            time: d.time as UTCTimestamp,
            value: d.close,
        }));
        areaSeriesRef.current.setData(priceData);

        const rsiData = data
            .filter(d => d.rsi !== undefined && d.rsi !== null)
            .map(d => ({ time: d.time as UTCTimestamp, value: d.rsi! }));
        rsiSeriesRef.current.setData(rsiData);
        
        if (data.length > 0) {
             chartRef.current?.timeScale().fitContent();
        }

    }, [data]);

    if (!data || data.length === 0) {
        return <div className="flex items-center justify-center h-full text-gray-500">No chart data available.</div>;
    }

    return (
        <div className="relative h-full w-full">
             {hoveredData && (hoveredData.price || hoveredData.rsi) && (
                <div className="absolute top-2 left-2 z-10 p-2 bg-dark-bg/90 border border-dark-border rounded-md text-xs text-gray-300 pointer-events-none shadow-lg">
                    <p className="font-semibold mb-1">{new Date(((hoveredData.price?.time || hoveredData.rsi?.time) as number) * 1000).toLocaleString()}</p>
                    {hoveredData.price && (
                        <p className="text-blue-400">Price: {formatCurrency(hoveredData.price.value)}</p>
                    )}
                    {hoveredData.rsi && (
                        <p className="text-purple-400">RSI: {hoveredData.rsi.value.toFixed(2)}</p>
                    )}
                </div>
            )}
            <div ref={chartContainerRef} className="h-full w-full" />
        </div>
    );
};
