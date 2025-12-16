import { useState, useEffect } from 'react';
import { supabase } from '../lib/supabase';
import { CreditCard, Building, Smartphone, Globe, Shield, FileText } from 'lucide-react';

interface Program {
  id: string;
  name: string;
  type: string;
}

export default function DonatePage() {
  const [programs, setPrograms] = useState<Program[]>([]);
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    country: 'India',
    state: '',
    city: '',
    address: '',
    panNumber: '',
    programId: '',
    amount: '',
    currency: 'INR',
    isRecurring: false,
    recurringFrequency: 'monthly',
    isAnonymous: false,
  });

  useEffect(() => {
    loadPrograms();
  }, []);

  async function loadPrograms() {
    const { data } = await supabase
      .from('donation_programs')
      .select('id, name, type')
      .eq('active', true)
      .order('sort_order');

    if (data) {
      setPrograms(data);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Payment integration required. This form will connect to your payment gateway (Razorpay/Stripe). Please configure payment settings.');
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value, type } = e.target;
    if (type === 'checkbox') {
      const checked = (e.target as HTMLInputElement).checked;
      setFormData((prev) => ({ ...prev, [name]: checked }));
    } else {
      setFormData((prev) => ({ ...prev, [name]: value }));
    }
  };

  return (
    <div className="pt-20 bg-gradient-to-br from-orange-50 via-white to-orange-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Make Your <span className="text-orange-600">Sacred Contribution</span>
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Your donation helps build a magnificent temple and spreads Krishna consciousness for generations to come
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-xl p-8 border border-orange-100">
              <h2 className="text-2xl font-bold text-gray-900 mb-6">Donation Details</h2>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="fullName"
                      value={formData.fullName}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="Enter your full name"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Email Address *
                    </label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="your.email@example.com"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={formData.phone}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                      placeholder="+91-XXXXXXXXXX"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      Country *
                    </label>
                    <input
                      type="text"
                      name="country"
                      value={formData.country}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      State *
                    </label>
                    <input
                      type="text"
                      name="state"
                      value={formData.state}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      City *
                    </label>
                    <input
                      type="text"
                      name="city"
                      value={formData.city}
                      onChange={handleInputChange}
                      required
                      className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Address
                  </label>
                  <textarea
                    name="address"
                    value={formData.address}
                    onChange={handleInputChange}
                    rows={2}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="Enter your full address"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    PAN Number (for 80G tax benefit)
                  </label>
                  <input
                    type="text"
                    name="panNumber"
                    value={formData.panNumber}
                    onChange={handleInputChange}
                    className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                    placeholder="ABCDE1234F"
                  />
                </div>

                <div className="border-t-2 border-gray-100 pt-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">Contribution Details</h3>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Select Program *
                      </label>
                      <select
                        name="programId"
                        value={formData.programId}
                        onChange={handleInputChange}
                        required
                        className="w-full px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                      >
                        <option value="">Choose a program</option>
                        {programs.map((program) => (
                          <option key={program.id} value={program.id}>
                            {program.name}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Amount *
                      </label>
                      <div className="flex space-x-2">
                        <select
                          name="currency"
                          value={formData.currency}
                          onChange={handleInputChange}
                          className="px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                        >
                          <option value="INR">₹ INR</option>
                          <option value="USD">$ USD</option>
                        </select>
                        <input
                          type="number"
                          name="amount"
                          value={formData.amount}
                          onChange={handleInputChange}
                          required
                          min="1"
                          className="flex-1 px-4 py-3 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                          placeholder="Enter amount"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 space-y-4">
                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="isRecurring"
                        checked={formData.isRecurring}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                      />
                      <span className="text-gray-700 font-medium">Make this a recurring donation</span>
                    </label>

                    {formData.isRecurring && (
                      <div className="ml-8">
                        <select
                          name="recurringFrequency"
                          value={formData.recurringFrequency}
                          onChange={handleInputChange}
                          className="px-4 py-2 border-2 border-gray-200 rounded-lg focus:border-orange-500 focus:outline-none transition-colors"
                        >
                          <option value="monthly">Monthly</option>
                          <option value="quarterly">Quarterly</option>
                          <option value="yearly">Yearly</option>
                        </select>
                      </div>
                    )}

                    <label className="flex items-center space-x-3 cursor-pointer">
                      <input
                        type="checkbox"
                        name="isAnonymous"
                        checked={formData.isAnonymous}
                        onChange={handleInputChange}
                        className="w-5 h-5 text-orange-600 border-gray-300 rounded focus:ring-orange-500"
                      />
                      <span className="text-gray-700 font-medium">Keep my donation anonymous</span>
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  className="w-full bg-gradient-to-r from-orange-500 to-orange-600 text-white px-8 py-4 rounded-full font-bold text-lg hover:from-orange-600 hover:to-orange-700 transition-all shadow-xl hover:shadow-2xl transform hover:scale-105"
                >
                  Proceed to Payment
                </button>

                <p className="text-sm text-gray-500 text-center">
                  By proceeding, you agree to our terms and conditions. All donations are eligible for 80G tax benefits.
                </p>
              </form>
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-2xl shadow-xl p-6 border border-orange-100">
              <h3 className="text-xl font-bold text-gray-900 mb-4">Payment Methods</h3>
              <div className="space-y-3">
                <div className="flex items-center space-x-3 text-gray-700">
                  <CreditCard className="w-5 h-5 text-orange-600" />
                  <span>Credit / Debit Cards</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Smartphone className="w-5 h-5 text-orange-600" />
                  <span>UPI & Mobile Wallets</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Building className="w-5 h-5 text-orange-600" />
                  <span>Net Banking</span>
                </div>
                <div className="flex items-center space-x-3 text-gray-700">
                  <Globe className="w-5 h-5 text-orange-600" />
                  <span>International Payments</span>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-white rounded-2xl p-6 border border-orange-100">
              <div className="flex items-center space-x-3 mb-4">
                <Shield className="w-6 h-6 text-orange-600" />
                <h3 className="text-lg font-bold text-gray-900">Secure & Verified</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-0.5">•</span>
                  <span>SSL encrypted transactions</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-0.5">•</span>
                  <span>PCI DSS compliant</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-0.5">•</span>
                  <span>Instant receipt generation</span>
                </li>
                <li className="flex items-start space-x-2">
                  <span className="text-orange-600 mt-0.5">•</span>
                  <span>80G tax exemption certificate</span>
                </li>
              </ul>
            </div>

            <div className="bg-gradient-to-br from-orange-600 to-orange-700 rounded-2xl p-6 text-white">
              <div className="flex items-center space-x-3 mb-4">
                <FileText className="w-6 h-6" />
                <h3 className="text-lg font-bold">Need Help?</h3>
              </div>
              <p className="text-orange-100 text-sm mb-4">
                Contact our seva team for assistance with donations or any questions.
              </p>
              <div className="space-y-2 text-sm">
                <p>📧 seva@abhaytirtha.org</p>
                <p>📞 +91-XXXXXXXXXX</p>
                <p>💬 WhatsApp Support</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
