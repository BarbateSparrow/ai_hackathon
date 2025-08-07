import { notFound } from 'next/navigation';

// Mock data for navigation items
const mockNavigationItems = [
  {
    id: '1',
    label: 'Home',
    url: '/',
    type: 'page',
    order: 1,
    active: true
  },
  {
    id: '2',
    label: 'Policies & Procedures',
    url: '/policies',
    type: 'page',
    order: 2,
    active: false
  },
  {
    id: '3',
    label: 'Benefits',
    url: '/benefits',
    type: 'page',
    order: 3,
    active: false
  },
  {
    id: '4',
    label: 'Forms',
    url: '/forms',
    type: 'page',
    order: 4,
    active: false
  },
  {
    id: '5',
    label: 'Contact HR',
    url: '/contact',
    type: 'page',
    order: 5,
    active: false
  }
];

// Mock available pages for adding to navigation
const mockAvailablePages = [
  { id: '1', title: 'Welcome to HR', slug: 'welcome' },
  { id: '2', title: 'Employee Handbook', slug: 'employee-handbook' },
  { id: '3', title: 'Benefits Overview', slug: 'benefits-overview' },
  { id: '4', title: 'Policies & Procedures', slug: 'policies-procedures' },
  { id: '5', title: 'Contact Information', slug: 'contact-info' },
  { id: '6', title: 'Training Resources', slug: 'training' },
  { id: '7', title: 'Company Directory', slug: 'directory' }
];

// Mock site data
const mockSiteData = {
  id: '1',
  name: 'Human Resources',
  department: 'HR',
  color: '#FF6B6B'
};

export default function NavigationPage({ params }: { params: { siteId: string } }) {
  const site = mockSiteData;
  const navigationItems = mockNavigationItems;
  const availablePages = mockAvailablePages;

  if (!site) {
    notFound();
  }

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
              <a href={`/sites/${site.id}/navigation`} className="flex items-center px-3 py-2 text-sm bg-blue-50 text-blue-600 rounded-md">
                <span className="mr-3">🧭</span>
                Navigation
              </a>
            </li>
            <li>
              <a href={`/sites/${site.id}/pages`} className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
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
                <h1 className="text-lg font-semibold text-gray-900">Navigation</h1>
                <p className="text-sm text-gray-500">{site.name} • Manage site navigation</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50">
                Preview
              </button>
              <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Save Changes
              </button>
            </div>
          </div>
        </header>

        {/* Main Content Section */}
        <main className="flex-1 p-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Current Navigation */}
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">Current Navigation</h2>
                  <p className="text-sm text-gray-500 mt-1">Drag and drop to reorder navigation items</p>
                </div>
                
                <div className="p-6">
                  <div className="space-y-3">
                    {navigationItems.map((item, index) => (
                      <div
                        key={item.id}
                        className="flex items-center justify-between p-4 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        <div className="flex items-center space-x-3">
                          <div className="w-6 h-6 bg-gray-300 rounded flex items-center justify-center cursor-move">
                            <svg className="w-4 h-4 text-gray-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 8h16M4 16h16" />
                            </svg>
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{item.label}</div>
                            <div className="text-xs text-gray-500">{item.url}</div>
                          </div>
                        </div>
                        
                        <div className="flex items-center space-x-2">
                          <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-blue-100 text-blue-800">
                            {item.type}
                          </span>
                          <button className="text-gray-400 hover:text-gray-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                            </svg>
                          </button>
                          <button className="text-red-400 hover:text-red-600">
                            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                            </svg>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                  
                  {/* Add New Item */}
                  <div className="mt-6 p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      + Add Navigation Item
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Available Pages */}
            <div className="lg:col-span-1">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">Available Pages</h2>
                  <p className="text-sm text-gray-500 mt-1">Add pages to your navigation</p>
                </div>
                
                <div className="p-6">
                  <div className="space-y-3">
                    {availablePages.map((page) => (
                      <div
                        key={page.id}
                        className="flex items-center justify-between p-3 bg-gray-50 rounded-lg border border-gray-200 hover:border-gray-300 transition-colors"
                      >
                        <div>
                          <div className="text-sm font-medium text-gray-900">{page.title}</div>
                          <div className="text-xs text-gray-500">/{page.slug}</div>
                        </div>
                        
                        <button className="text-blue-600 hover:text-blue-700 text-sm font-medium">
                          Add
                        </button>
                      </div>
                    ))}
                  </div>
                  
                  {/* Create New Page */}
                  <div className="mt-6 p-4 border-2 border-dashed border-gray-300 rounded-lg text-center">
                    <button className="text-blue-600 hover:text-blue-700 font-medium">
                      + Create New Page
                    </button>
                  </div>
                </div>
              </div>

              {/* Navigation Settings */}
              <div className="mt-6 bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-4 border-b border-gray-200">
                  <h2 className="text-lg font-medium text-gray-900">Navigation Settings</h2>
                </div>
                
                <div className="p-6 space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Navigation Style
                    </label>
                    <select className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                      <option>Horizontal</option>
                      <option>Vertical</option>
                      <option>Dropdown</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Show Home Link
                    </label>
                    <div className="flex items-center">
                      <input type="checkbox" className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded" defaultChecked />
                      <label className="ml-2 text-sm text-gray-700">Always show home link</label>
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Maximum Items
                    </label>
                    <input
                      type="number"
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      defaultValue={10}
                      min={1}
                      max={20}
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
