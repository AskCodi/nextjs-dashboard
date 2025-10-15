"use client";

import { useState, useMemo } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import TypingAnimation from "@/components/magicui/typing-animation";
import { 
  Search, 
  Filter, 
  Download, 
  MoreHorizontal, 
  ArrowUpDown, 
  ArrowUp, 
  ArrowDown,
  Eye,
  EyeOff,
  Trash2,
  Edit,
  UserCheck,
  UserX,
  Mail,
  Phone,
  Calendar
} from "lucide-react";

// Sample data
const initialData = [
  {
    id: 1,
    name: "Alice Johnson",
    email: "alice.johnson@example.com",
    role: "Admin",
    status: "Active",
    department: "Engineering",
    salary: 85000,
    joinDate: "2023-01-15",
    lastLogin: "2024-09-19",
    projects: 12,
    performance: "Excellent"
  },
  {
    id: 2,
    name: "Bob Smith",
    email: "bob.smith@example.com",
    role: "Developer",
    status: "Active",
    department: "Engineering",
    salary: 72000,
    joinDate: "2023-03-22",
    lastLogin: "2024-09-18",
    projects: 8,
    performance: "Good"
  },
  {
    id: 3,
    name: "Carol Davis",
    email: "carol.davis@example.com",
    role: "Designer",
    status: "Inactive",
    department: "Design",
    salary: 68000,
    joinDate: "2022-11-10",
    lastLogin: "2024-09-10",
    projects: 15,
    performance: "Excellent"
  },
  {
    id: 4,
    name: "David Wilson",
    email: "david.wilson@example.com",
    role: "Manager",
    status: "Active",
    department: "Marketing",
    salary: 95000,
    joinDate: "2022-05-08",
    lastLogin: "2024-09-19",
    projects: 6,
    performance: "Good"
  },
  {
    id: 5,
    name: "Eva Brown",
    email: "eva.brown@example.com",
    role: "Developer",
    status: "Active",
    department: "Engineering",
    salary: 74000,
    joinDate: "2023-07-12",
    lastLogin: "2024-09-17",
    projects: 10,
    performance: "Good"
  },
  {
    id: 6,
    name: "Frank Miller",
    email: "frank.miller@example.com",
    role: "Analyst",
    status: "Active",
    department: "Finance",
    salary: 62000,
    joinDate: "2023-09-05",
    lastLogin: "2024-09-16",
    projects: 4,
    performance: "Average"
  },
  {
    id: 7,
    name: "Grace Lee",
    email: "grace.lee@example.com",
    role: "Designer",
    status: "Active",
    department: "Design",
    salary: 71000,
    joinDate: "2023-02-28",
    lastLogin: "2024-09-19",
    projects: 18,
    performance: "Excellent"
  },
  {
    id: 8,
    name: "Henry Taylor",
    email: "henry.taylor@example.com",
    role: "Developer",
    status: "Inactive",
    department: "Engineering",
    salary: 76000,
    joinDate: "2022-12-01",
    lastLogin: "2024-08-30",
    projects: 7,
    performance: "Good"
  }
];

const statusColors = {
  Active: "bg-green-100 text-green-800",
  Inactive: "bg-red-100 text-red-800"
};

const performanceColors = {
  Excellent: "bg-blue-100 text-blue-800",
  Good: "bg-green-100 text-green-800",
  Average: "bg-yellow-100 text-yellow-800",
  Poor: "bg-red-100 text-red-800"
};

const columns = [
  { key: 'name', label: 'Name', sortable: true },
  { key: 'email', label: 'Email', sortable: true },
  { key: 'role', label: 'Role', sortable: true },
  { key: 'status', label: 'Status', sortable: true },
  { key: 'department', label: 'Department', sortable: true },
  { key: 'salary', label: 'Salary', sortable: true },
  { key: 'joinDate', label: 'Join Date', sortable: true },
  { key: 'projects', label: 'Projects', sortable: true },
  { key: 'performance', label: 'Performance', sortable: true },
  { key: 'actions', label: 'Actions', sortable: false }
];

export default function DataTablesPage() {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState("");
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [selectedRows, setSelectedRows] = useState([]);
  const [filters, setFilters] = useState({
    status: "all",
    department: "all",
    role: "all",
    performance: "all"
  });
  const [visibleColumns, setVisibleColumns] = useState(
    columns.reduce((acc, col) => ({ ...acc, [col.key]: true }), {})
  );
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(5);

  // Get unique filter values
  const filterOptions = useMemo(() => ({
    status: [...new Set(data.map(item => item.status))],
    department: [...new Set(data.map(item => item.department))],
    role: [...new Set(data.map(item => item.role))],
    performance: [...new Set(data.map(item => item.performance))]
  }), [data]);

  // Filter and search data
  const filteredData = useMemo(() => {
    let filtered = data.filter(item => {
      const matchesSearch = Object.values(item)
        .join(' ')
        .toLowerCase()
        .includes(search.toLowerCase());
      
      const matchesFilters = Object.entries(filters).every(([key, value]) => 
        value === "all" || item[key] === value
      );

      return matchesSearch && matchesFilters;
    });

    // Sort data
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        const aVal = a[sortConfig.key];
        const bVal = b[sortConfig.key];
        
        if (aVal < bVal) return sortConfig.direction === 'asc' ? -1 : 1;
        if (aVal > bVal) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }

    return filtered;
  }, [data, search, filters, sortConfig]);

  // Pagination
  const totalPages = Math.ceil(filteredData.length / itemsPerPage);
  const paginatedData = filteredData.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  const handleSort = (key) => {
    setSortConfig(prev => ({
      key,
      direction: prev.key === key && prev.direction === 'asc' ? 'desc' : 'asc'
    }));
  };

  const handleSelectAll = (checked) => {
    setSelectedRows(checked ? paginatedData.map(item => item.id) : []);
  };

  const handleSelectRow = (id, checked) => {
    setSelectedRows(prev => 
      checked 
        ? [...prev, id]
        : prev.filter(rowId => rowId !== id)
    );
  };

  const handleBulkDelete = () => {
    setData(prev => prev.filter(item => !selectedRows.includes(item.id)));
    setSelectedRows([]);
  };

  const handleExport = () => {
    const csvContent = [
      columns.filter(col => col.key !== 'actions' && visibleColumns[col.key]).map(col => col.label).join(','),
      ...filteredData.map(row => 
        columns
          .filter(col => col.key !== 'actions' && visibleColumns[col.key])
          .map(col => row[col.key])
          .join(',')
      )
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'employees.csv';
    a.click();
    window.URL.revokeObjectURL(url);
  };

  const getSortIcon = (columnKey) => {
    if (sortConfig.key !== columnKey) {
      return <ArrowUpDown className="h-4 w-4" />;
    }
    return sortConfig.direction === 'asc' ? 
      <ArrowUp className="h-4 w-4" /> : 
      <ArrowDown className="h-4 w-4" />;
  };

  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 0
    }).format(amount);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <TypingAnimation 
          text="Data Tables" 
          className="text-3xl font-bold tracking-tight"
          duration={80}
        />
        <p className="text-muted-foreground mt-2">
          Advanced data tables with sorting, filtering, and export capabilities.
        </p>
      </div>

      <Card>
        <CardHeader>
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between space-y-4 sm:space-y-0">
            <div>
              <CardTitle>Employee Directory</CardTitle>
              <CardDescription>
                Manage and view employee information with advanced filtering
              </CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="outline" onClick={handleExport}>
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </Button>
              {selectedRows.length > 0 && (
                <Button variant="destructive" onClick={handleBulkDelete}>
                  <Trash2 className="h-4 w-4 mr-2" />
                  Delete ({selectedRows.length})
                </Button>
              )}
            </div>
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {/* Search and Filters */}
          <div className="flex flex-col sm:flex-row sm:items-center space-y-4 sm:space-y-0 sm:space-x-4">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
              <Input
                placeholder="Search employees..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-10"
              />
            </div>
            
            <div className="flex flex-wrap items-center gap-2">
              {Object.entries(filters).map(([key, value]) => (
                <Select
                  key={key}
                  value={value}
                  onValueChange={(newValue) => 
                    setFilters(prev => ({ ...prev, [key]: newValue }))
                  }
                >
                  <SelectTrigger className="w-32">
                    <SelectValue placeholder={key.charAt(0).toUpperCase() + key.slice(1)} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All {key}</SelectItem>
                    {filterOptions[key].map(option => (
                      <SelectItem key={option} value={option}>
                        {option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              ))}

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="outline" size="icon">
                    <EyeOff className="h-4 w-4" />
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-48">
                  <DropdownMenuLabel>Toggle Columns</DropdownMenuLabel>
                  <DropdownMenuSeparator />
                  {columns.filter(col => col.key !== 'actions').map(column => (
                    <DropdownMenuCheckboxItem
                      key={column.key}
                      checked={visibleColumns[column.key]}
                      onCheckedChange={(checked) =>
                        setVisibleColumns(prev => ({ ...prev, [column.key]: checked }))
                      }
                    >
                      {column.label}
                    </DropdownMenuCheckboxItem>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>

          {/* Results Summary */}
          <div className="flex items-center justify-between text-sm text-muted-foreground">
            <span>
              Showing {paginatedData.length} of {filteredData.length} results
              {selectedRows.length > 0 && ` (${selectedRows.length} selected)`}
            </span>
            <div className="flex items-center space-x-2">
              <span>Rows per page:</span>
              <Select
                value={itemsPerPage.toString()}
                onValueChange={(value) => {
                  setItemsPerPage(parseInt(value));
                  setCurrentPage(1);
                }}
              >
                <SelectTrigger className="w-20">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="5">5</SelectItem>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>

          {/* Data Table */}
          <div className="border rounded-lg overflow-hidden">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-12">
                    <Checkbox
                      checked={
                        paginatedData.length > 0 && 
                        paginatedData.every(item => selectedRows.includes(item.id))
                      }
                      onCheckedChange={handleSelectAll}
                    />
                  </TableHead>
                  {columns
                    .filter(col => visibleColumns[col.key])
                    .map(column => (
                      <TableHead key={column.key}>
                        {column.sortable ? (
                          <Button
                            variant="ghost"
                            onClick={() => handleSort(column.key)}
                            className="h-auto p-0 font-semibold hover:bg-transparent"
                          >
                            {column.label}
                            {getSortIcon(column.key)}
                          </Button>
                        ) : (
                          <span className="font-semibold">{column.label}</span>
                        )}
                      </TableHead>
                    ))}
                </TableRow>
              </TableHeader>
              <TableBody>
                {paginatedData.map((row) => (
                  <TableRow key={row.id}>
                    <TableCell>
                      <Checkbox
                        checked={selectedRows.includes(row.id)}
                        onCheckedChange={(checked) => handleSelectRow(row.id, checked)}
                      />
                    </TableCell>
                    
                    {visibleColumns.name && (
                      <TableCell className="font-medium">{row.name}</TableCell>
                    )}
                    
                    {visibleColumns.email && (
                      <TableCell>
                        <div className="flex items-center">
                          <Mail className="h-3 w-3 mr-1 text-muted-foreground" />
                          {row.email}
                        </div>
                      </TableCell>
                    )}
                    
                    {visibleColumns.role && (
                      <TableCell>{row.role}</TableCell>
                    )}
                    
                    {visibleColumns.status && (
                      <TableCell>
                        <Badge className={statusColors[row.status]}>
                          {row.status === 'Active' ? <UserCheck className="h-3 w-3 mr-1" /> : <UserX className="h-3 w-3 mr-1" />}
                          {row.status}
                        </Badge>
                      </TableCell>
                    )}
                    
                    {visibleColumns.department && (
                      <TableCell>{row.department}</TableCell>
                    )}
                    
                    {visibleColumns.salary && (
                      <TableCell className="font-mono">{formatCurrency(row.salary)}</TableCell>
                    )}
                    
                    {visibleColumns.joinDate && (
                      <TableCell>
                        <div className="flex items-center">
                          <Calendar className="h-3 w-3 mr-1 text-muted-foreground" />
                          {formatDate(row.joinDate)}
                        </div>
                      </TableCell>
                    )}
                    
                    {visibleColumns.projects && (
                      <TableCell className="text-center">{row.projects}</TableCell>
                    )}
                    
                    {visibleColumns.performance && (
                      <TableCell>
                        <Badge className={performanceColors[row.performance]}>
                          {row.performance}
                        </Badge>
                      </TableCell>
                    )}
                    
                    {visibleColumns.actions && (
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>
                              <Eye className="h-4 w-4 mr-2" />
                              View Details
                            </DropdownMenuItem>
                            <DropdownMenuItem>
                              <Edit className="h-4 w-4 mr-2" />
                              Edit
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem className="text-red-600">
                              <Trash2 className="h-4 w-4 mr-2" />
                              Delete
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    )}
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-center space-x-2">
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                disabled={currentPage === 1}
              >
                Previous
              </Button>
              
              <div className="flex items-center space-x-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1)
                  .filter(page => 
                    page === 1 || 
                    page === totalPages || 
                    Math.abs(page - currentPage) <= 1
                  )
                  .map((page, index, array) => (
                    <div key={page} className="flex items-center">
                      {index > 0 && array[index - 1] !== page - 1 && (
                        <span className="px-2">...</span>
                      )}
                      <Button
                        variant={currentPage === page ? "default" : "outline"}
                        size="sm"
                        onClick={() => setCurrentPage(page)}
                      >
                        {page}
                      </Button>
                    </div>
                  ))}
              </div>
              
              <Button
                variant="outline"
                onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
                disabled={currentPage === totalPages}
              >
                Next
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
