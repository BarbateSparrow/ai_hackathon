import { notFound } from 'next/navigation';

// Mock data for pages
const mockPages = [
  {
    id: '1',
    title: 'Welcome to HR',
    status: 'published',
    createdDate: '2024-01-15',
    modifiedDate: '2024-01-20',
    author: 'HR Admin',
    slug: 'welcome'
  },
  {
    id: '2',
    title: 'Employee Handbook',
    status: 'published',
    createdDate: '2024-01-10',
    modifiedDate: '2024-01-18',
    author: 'HR Manager',
    slug: 'employee-handbook'
  },
  {
    id: '3',
    title: 'Benefits Overview',
    status: 'draft',
    createdDate: '2024-01-12',
    modifiedDate: '2024-01-19',
    author: 'HR Admin',
    slug: 'benefits-overview'
  },
  {
    id: '4',
    title: 'Policies & Procedures',
    status: 'published',
    createdDate: '2024-01-08',
    modifiedDate: '2024-01-16',
    author: 'HR Manager',
    slug: 'policies-procedures'
  },
  {
    id: '5',
    title: 'Contact Information',
    status: 'archived',
    createdDate: '2024-01-05',
    modifiedDate: '2024-01-14',
    author: 'HR Admin',
    slug: 'contact-info'
  }
];

// Mock site data
const mockSiteData = {
  id: '1',
  name: 'Human Resources',
  department: 'HR',
  color: '#FF6B6B'
};

export default function PagesPage({ params }: { params: { siteId: string } }) {
  const site = mockSiteData;
  const pages = mockPages;

  if (!site) {
    notFound();
  }

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      published: { color: 'bg-green-100 text-green-800', label: 'Published' },
      draft: { color: 'bg-yellow-100 text-yellow-800', label: 'Draft' },
      archived: { color: 'bg-gray-100 text-gray-800', label: 'Archived' }
    };
    
    const config = statusConfig[status as keyof typeof statusConfig] || statusConfig.draft;
    
    return (
      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${config.color}`}>
        {config.label}
      </span>
    );
  };

  return (
    <div className="flex h-screen bg-gray-50">
      {/* Left Sidebar - Site Management Navigation */}
      <div className="w-[230px] bg-white border-r border-gray-200 flex flex-col">
        {/* Logo Section */}
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center">
            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
              <span className="text-white font-bold text-sm">SP</span>
            </div>
            <span className="ml-3 font-semibold text-gray-800">ShortPoint</span>
          </div>
        </div>

        {/* Site Management Navigation */}
        <nav className="flex-1 p-4">
          <div className="mb-4">
            <div className="flex items-center px-3 py-2">
              <div
                className="w-6 h-6 rounded flex items-center justify-center text-white text-xs font-semibold mr-3"
                style={{ backgroundColor: site.color }}
              >
                {site.department}
              </div>
              <span className="text-sm font-medium text-gray-900">{site.name}</span>
            </div>
          </div>
          
          <ul className="space-y-2">
            <li>
              <a href={`/sites/${site.id}`} className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
                <span className="mr-3">🧭</span>
                Navigation
              </a>
            </li>
            <li>
              <a href={`/sites/${site.id}/pages`} className="flex items-center px-3 py-2 text-sm bg-blue-50 text-blue-600 rounded-md">
                <span className="mr-3">📄</span>
                Pages
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
                <span className="mr-3">📁</span>
                Assets Library
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
                <span className="mr-3">👥</span>
                Site Team
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
                <span className="mr-3">🎨</span>
                Theme
              </a>
            </li>
            <li>
              <a href="#" className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
                <span className="mr-3">⚙️</span>
                Settings
              </a>
            </li>
          </ul>
        </nav>

        {/* Back to Dashboard */}
        <div className="p-4 border-t border-gray-200">
          <a href="/" className="flex items-center text-sm text-gray-600 hover:text-gray-900">
            <span className="mr-2">←</span>
            Back to Dashboard
          </a>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col">
        {/* Top Header Bar */}
        <header className="bg-white border-b border-gray-200 px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div>
                <h1 className="text-lg font-semibold text-gray-900">Pages</h1>
                <p className="text-sm text-gray-500">{site.name} • Manage site pages</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50">
                Import
              </button>
              <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700">
                + New Page
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Section */}
        <main className="flex-1 p-6">
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            {/* Table Header */}
            <div className="px-6 py-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h2 className="text-lg font-medium text-gray-900">All Pages</h2>
                <div className="flex items-center space-x-4">
                  <div className="relative">
                    <input
                      type="text"
                      placeholder="Search pages..."
                      className="w-64 pl-10 pr-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                    <svg
                      className="absolute left-3 top-2.5 h-5 w-5 text-gray-400"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                      />
                    </svg>
                  </div>
                  <select className="px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option>All Status</option>
                    <option>Published</option>
                    <option>Draft</option>
                    <option>Archived</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Table */}
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Page Name
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Created
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Modified
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Author
                    </th>
                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {pages.map((page) => (
                    <tr key={page.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div>
                          <div className="text-sm font-medium text-gray-900">{page.title}</div>
                          <div className="text-sm text-gray-500">/{page.slug}</div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        {getStatusBadge(page.status)}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(page.createdDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {new Date(page.modifiedDate).toLocaleDateString()}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                        {page.author}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                        <div className="flex items-center justify-end space-x-2">
                          <button className="text-blue-600 hover:text-blue-900">Edit</button>
                          <button className="text-gray-600 hover:text-gray-900">Duplicate</button>
                          <button className="text-red-600 hover:text-red-900">Delete</button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Table Footer */}
            <div className="px-6 py-4 border-t border-gray-200">
              <div className="flex items-center justify-between">
                <div className="text-sm text-gray-500">
                  Showing {pages.length} of {pages.length} pages
                </div>
                <div className="flex items-center space-x-2">
                  <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 border border-gray-300 rounded-md">
                    Previous
                  </button>
                  <button className="px-3 py-1 text-sm text-gray-500 hover:text-gray-700 border border-gray-300 rounded-md">
                    Next
                  </button>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
