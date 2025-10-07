import { Component, OnInit, OnDestroy, ViewChild, ElementRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { DashboardService } from '../../services/dashboard.service';
import { ChartData, TimeSeriesData } from '../../models/dashboard.model';
import { Chart, ChartConfiguration, registerables } from 'chart.js';
import * as d3 from 'd3';

Chart.register(...registerables);

@Component({
  selector: 'app-charts',
  imports: [CommonModule],
  templateUrl: './charts.html',
  styleUrl: './charts.scss'
})
export class ChartsComponent implements OnInit, OnDestroy {
  @ViewChild('revenueChart') revenueChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('activityChart') activityChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('genreChart') genreChartRef!: ElementRef<HTMLCanvasElement>;
  @ViewChild('d3Chart') d3ChartRef!: ElementRef<HTMLDivElement>;

  private revenueChart: Chart | null = null;
  private activityChart: Chart | null = null;
  private genreChart: Chart | null = null;
  private d3Chart: any = null;

  revenueData: ChartData | null = null;
  activityData: ChartData | null = null;
  genreData: ChartData | null = null;
  timeSeriesData: TimeSeriesData[] = [];

  constructor(private dashboardService: DashboardService) {}

  ngOnInit(): void {
    this.loadChartData();
  }

  ngAfterViewInit(): void {
    setTimeout(() => {
      this.initializeCharts();
      this.initializeD3Chart();
    }, 100);
  }

  ngOnDestroy(): void {
    this.destroyCharts();
  }

  private loadChartData(): void {
    this.dashboardService.getRevenueChartData().subscribe(data => {
      this.revenueData = data;
      this.updateRevenueChart();
    });

    this.dashboardService.getPlayerActivityChartData().subscribe(data => {
      this.activityData = data;
      this.updateActivityChart();
    });

    this.dashboardService.getGameGenreDistribution().subscribe(data => {
      this.genreData = data;
      this.updateGenreChart();
    });

    this.dashboardService.getTimeSeriesData().subscribe(data => {
      this.timeSeriesData = data;
      this.updateD3Chart();
    });
  }

  private initializeCharts(): void {
    this.initializeRevenueChart();
    this.initializeActivityChart();
    this.initializeGenreChart();
  }

  private initializeRevenueChart(): void {
    if (!this.revenueChartRef || !this.revenueData) return;

    const ctx = this.revenueChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: 'line',
      data: {
        labels: this.revenueData.labels,
        datasets: this.revenueData.datasets.map(dataset => ({
          ...dataset,
          tension: 0.4,
          pointBackgroundColor: '#667eea',
          pointBorderColor: '#667eea',
          pointRadius: 6,
          pointHoverRadius: 8,
        }))
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#374151',
              font: { size: 12, weight: 'bold' }
            }
          },
          title: {
            display: true,
            text: 'Monthly Revenue Trend',
            color: '#374151',
            font: { size: 16, weight: 'bold' }
          }
        },
        scales: {
          x: {
            grid: { color: '#E5E7EB' },
            ticks: { color: '#6B7280' }
          },
          y: {
            grid: { color: '#E5E7EB' },
            ticks: { 
              color: '#6B7280',
              callback: function(value) {
                return '$' + (value as number / 1000) + 'K';
              }
            }
          }
        },
        interaction: {
          intersect: false,
          mode: 'index'
        }
      }
    };

    this.revenueChart = new Chart(ctx, config);
  }

  private initializeActivityChart(): void {
    if (!this.activityChartRef || !this.activityData) return;

    const ctx = this.activityChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: 'bar',
      data: {
        labels: this.activityData.labels,
        datasets: this.activityData.datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: {
              color: '#374151',
              font: { size: 12, weight: 'bold' }
            }
          },
          title: {
            display: true,
            text: 'Weekly Player Activity',
            color: '#374151',
            font: { size: 16, weight: 'bold' }
          }
        },
        scales: {
          x: {
            grid: { color: '#E5E7EB' },
            ticks: { color: '#6B7280' }
          },
          y: {
            grid: { color: '#E5E7EB' },
            ticks: { color: '#6B7280' }
          }
        }
      }
    };

    this.activityChart = new Chart(ctx, config);
  }

  private initializeGenreChart(): void {
    if (!this.genreChartRef || !this.genreData) return;

    const ctx = this.genreChartRef.nativeElement.getContext('2d');
    if (!ctx) return;

    const config: ChartConfiguration = {
      type: 'doughnut',
      data: {
        labels: this.genreData.labels,
        datasets: this.genreData.datasets
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'right',
            labels: {
              color: '#374151',
              font: { size: 12, weight: 'bold' },
              usePointStyle: true,
              padding: 20
            }
          },
          title: {
            display: true,
            text: 'Games by Genre Distribution',
            color: '#374151',
            font: { size: 16, weight: 'bold' }
          }
        }
      }
    };

    this.genreChart = new Chart(ctx, config);
  }

  private initializeD3Chart(): void {
    if (!this.d3ChartRef || !this.timeSeriesData.length) return;

    this.updateD3Chart();
  }

  private updateRevenueChart(): void {
    if (this.revenueChart && this.revenueData) {
      this.revenueChart.data.labels = this.revenueData.labels;
      this.revenueChart.data.datasets = this.revenueData.datasets;
      this.revenueChart.update();
    }
  }

  private updateActivityChart(): void {
    if (this.activityChart && this.activityData) {
      this.activityChart.data.labels = this.activityData.labels;
      this.activityChart.data.datasets = this.activityData.datasets;
      this.activityChart.update();
    }
  }

  private updateGenreChart(): void {
    if (this.genreChart && this.genreData) {
      this.genreChart.data.labels = this.genreData.labels;
      this.genreChart.data.datasets = this.genreData.datasets;
      this.genreChart.update();
    }
  }

  private updateD3Chart(): void {
    if (!this.d3ChartRef || !this.timeSeriesData.length) return;

    // Clear previous chart
    d3.select(this.d3ChartRef.nativeElement).selectAll('*').remove();

    const margin = { top: 20, right: 30, bottom: 40, left: 50 };
    const width = 400 - margin.left - margin.right;
    const height = 300 - margin.top - margin.bottom;

    const svg = d3.select(this.d3ChartRef.nativeElement)
      .append('svg')
      .attr('width', width + margin.left + margin.right)
      .attr('height', height + margin.top + margin.bottom);

    const g = svg.append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const x = d3.scaleTime()
      .domain(d3.extent(this.timeSeriesData, (d: TimeSeriesData) => d.timestamp) as [Date, Date])
      .range([0, width]);

    const y = d3.scaleLinear()
      .domain([0, d3.max(this.timeSeriesData, (d: TimeSeriesData) => d.value) as number])
      .range([height, 0]);

    const line = d3.line<TimeSeriesData>()
      .x((d: TimeSeriesData) => x(d.timestamp))
      .y((d: TimeSeriesData) => y(d.value))
      .curve(d3.curveMonotoneX);

    // Add area
    const area = d3.area<TimeSeriesData>()
      .x((d: TimeSeriesData) => x(d.timestamp))
      .y0(height)
      .y1((d: TimeSeriesData) => y(d.value))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(this.timeSeriesData)
      .attr('fill', 'rgba(102, 126, 234, 0.1)')
      .attr('d', area);

    g.append('path')
      .datum(this.timeSeriesData)
      .attr('fill', 'none')
      .attr('stroke', '#667eea')
      .attr('stroke-width', 3)
      .attr('d', line);

    // Add circles for data points
    g.selectAll('circle')
      .data(this.timeSeriesData)
      .enter().append('circle')
      .attr('cx', (d: TimeSeriesData) => x(d.timestamp))
      .attr('cy', (d: TimeSeriesData) => y(d.value))
      .attr('r', 4)
      .attr('fill', '#667eea')
      .attr('stroke', 'white')
      .attr('stroke-width', 2);

    // Add axes
    g.append('g')
      .attr('transform', `translate(0,${height})`)
      .call(d3.axisBottom(x).tickFormat((domainValue: Date | d3.NumberValue, index: number) => {
        if (domainValue instanceof Date) {
          return d3.timeFormat('%H:%M')(domainValue);
        }
        return '';
      }));

    g.append('g')
      .call(d3.axisLeft(y));

    // Add title
    g.append('text')
      .attr('x', width / 2)
      .attr('y', -5)
      .attr('text-anchor', 'middle')
      .style('font-size', '14px')
      .style('font-weight', 'bold')
      .style('fill', '#374151')
      .text('Real-time Activity (Last 24 Hours)');
  }

  private destroyCharts(): void {
    if (this.revenueChart) {
      this.revenueChart.destroy();
      this.revenueChart = null;
    }
    if (this.activityChart) {
      this.activityChart.destroy();
      this.activityChart = null;
    }
    if (this.genreChart) {
      this.genreChart.destroy();
      this.genreChart = null;
    }
  }
}
