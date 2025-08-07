import { notFound } from 'next/navigation';

// Mock data for site information
const mockSiteData = {
  id: '1',
  name: 'Human Resources',
  department: 'HR',
  color: '#FF6B6B',
  navigation: [
    { id: 'home', label: 'Home', active: true },
    { id: 'policies', label: 'Policies & Procedures', active: false },
    { id: 'benefits', label: 'Benefits', active: false },
    { id: 'forms', label: 'Forms', active: false },
    { id: 'contact', label: 'Contact HR', active: false }
  ],
  content: {
    title: 'Welcome to Human Resources',
    subtitle: 'Your central hub for all HR-related information and resources',
    sections: [
      {
        title: 'Quick Actions',
        items: [
          { label: 'Request Time Off', icon: '📅', color: 'bg-blue-100 text-blue-600' },
          { label: 'Update Personal Info', icon: '👤', color: 'bg-green-100 text-green-600' },
          { label: 'View Pay Stubs', icon: '💰', color: 'bg-purple-100 text-purple-600' },
          { label: 'Submit Expense Report', icon: '📊', color: 'bg-orange-100 text-orange-600' }
        ]
      },
      {
        title: 'Recent Updates',
        items: [
          { text: 'New PTO policy effective January 1st', date: '2 days ago' },
          { text: 'Updated health insurance benefits', date: '1 week ago' },
          { text: 'New employee handbook available', date: '2 weeks ago' }
        ]
      }
    ]
  }
};

export default function SiteHomePage({ params }: { params: { siteId: string } }) {
  // In a real app, you'd fetch site data based on siteId
  const site = mockSiteData;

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
              <a href={`/sites/${site.id}/navigation`} className="flex items-center px-3 py-2 text-sm text-gray-600 hover:bg-gray-50 hover:text-gray-900 rounded-md">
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
                <h1 className="text-lg font-semibold text-gray-900">{site.name}</h1>
                <p className="text-sm text-gray-500">Home</p>
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <button className="px-4 py-2 text-sm text-gray-600 hover:text-gray-900 border border-gray-300 rounded-md hover:bg-gray-50">
                Preview
              </button>
              <button className="px-4 py-2 text-sm bg-blue-600 text-white rounded-md hover:bg-blue-700">
                Edit Page
              </button>
            </div>
          </div>
        </header>

        {/* Horizontal Site Navigation */}
        <nav className="bg-white border-b border-gray-200 px-6">
          <div className="flex space-x-8">
            {site.navigation.map((item) => (
              <a
                key={item.id}
                href="#"
                className={`py-3 px-1 border-b-2 text-sm font-medium transition-colors ${
                  item.active
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {item.label}
              </a>
            ))}
          </div>
        </nav>

        {/* Main Content Section */}
        <main className="flex-1 p-6">
          <div className="max-w-4xl mx-auto">
            {/* Hero Section */}
            <div className="text-center mb-12">
              <h1 className="text-4xl font-bold text-gray-900 mb-4">{site.content.title}</h1>
              <p className="text-xl text-gray-600">{site.content.subtitle}</p>
            </div>

                            {/* Content Sections */}
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  {/* Quick Actions */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">{site.content.sections[0].title}</h2>
                    <div className="grid grid-cols-2 gap-4">
                      {(site.content.sections[0].items as any[]).map((item: any, index) => (
                        <button
                          key={index}
                          className="flex items-center p-4 rounded-lg border border-gray-200 hover:border-gray-300 hover:shadow-sm transition-all"
                        >
                          <span className={`w-10 h-10 rounded-lg flex items-center justify-center mr-3 ${item.color}`}>
                            {item.icon}
                          </span>
                          <span className="text-sm font-medium text-gray-900">{item.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Recent Updates */}
                  <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
                    <h2 className="text-xl font-semibold text-gray-900 mb-4">{site.content.sections[1].title}</h2>
                    <div className="space-y-4">
                      {(site.content.sections[1].items as any[]).map((item: any, index) => (
                        <div key={index} className="flex items-start space-x-3 p-3 rounded-lg hover:bg-gray-50">
                          <div className="w-2 h-2 bg-blue-500 rounded-full mt-2"></div>
                          <div className="flex-1">
                            <p className="text-sm text-gray-900">{item.text}</p>
                            <p className="text-xs text-gray-500 mt-1">{item.date}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

            {/* Additional Content */}
            <div className="mt-8 bg-white rounded-lg shadow-sm border border-gray-200 p-6">
              <h2 className="text-xl font-semibold text-gray-900 mb-4">Important Information</h2>
              <div className="prose max-w-none">
                <p className="text-gray-600 mb-4">
                  Welcome to the Human Resources department portal. Here you'll find all the resources, 
                  policies, and tools you need to manage your employment experience effectively.
                </p>
                <p className="text-gray-600">
                  If you have any questions or need assistance, please don't hesitate to contact our 
                  HR team through the contact form or by reaching out directly to your HR representative.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}
