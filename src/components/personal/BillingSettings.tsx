export default function BillingSettings() {
  return (
    <div className="bg-white dark:bg-gray-900 rounded-xl shadow p-8">
      <h3 className="text-xl font-bold mb-2">Billing Settings</h3>
      <p className="text-gray-500 mb-4">
        Manage your payment methods and billing history.
      </p>
      <div className="mb-6">
        <button className="px-4 py-2 bg-blue-500 text-white rounded shadow">
          + Add another card
        </button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
        <div>
          <label className="block text-sm font-medium mb-1">
            Name on your Card
          </label>
          <input
            type="text"
            className="w-full p-2 rounded border"
            placeholder="Cardholder Name"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Expiry</label>
          <input
            type="text"
            className="w-full p-2 rounded border"
            placeholder="MM/YYYY"
          />
        </div>
        <div className="md:col-span-2">
          <label className="block text-sm font-medium mb-1">Card Number</label>
          <input
            type="text"
            className="w-full p-2 rounded border"
            placeholder="Card Number"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">CVV</label>
          <input
            type="password"
            className="w-full p-2 rounded border"
            placeholder="CVV"
          />
        </div>
      </div>
      <div className="mb-6">
        <h4 className="font-semibold mb-2">Contact email</h4>
        <div className="flex flex-col space-y-2">
          <label className="flex items-center space-x-2">
            <input type="radio" name="contactEmail" defaultChecked />
            <span>
              Send to the existing email{" "}
              <span className="font-semibold">your@email.com</span>
            </span>
          </label>
          <label className="flex items-center space-x-2">
            <input type="radio" name="contactEmail" />
            <span>Add another email address</span>
          </label>
        </div>
      </div>
      <div>
        <h4 className="font-semibold mb-2">Billing History</h4>
        <table className="w-full text-left border">
          <thead>
            <tr className="bg-gray-100 dark:bg-gray-700">
              <th className="p-2">Invoice</th>
              <th className="p-2">Date</th>
              <th className="p-2">Amount</th>
              <th className="p-2">Status</th>
              <th className="p-2">Tracking & Address</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td className="p-2">Account Sale</td>
              <td className="p-2">Apr 14, 2004</td>
              <td className="p-2">$3,050</td>
              <td className="p-2 text-green-600">Pending</td>
              <td className="p-2">
                LM58405575CN
                <br />
                <span className="text-xs">313 Main Road, Sunderland</span>
              </td>
            </tr>
            <tr>
              <td className="p-2">Account Sale</td>
              <td className="p-2">Jun 24, 2008</td>
              <td className="p-2">$1,050</td>
              <td className="p-2 text-red-600">Cancelled</td>
              <td className="p-2">
                AZ938540353US
                <br />
                <span className="text-xs">96 Grange Road, Peterborough</span>
              </td>
            </tr>
            <tr>
              <td className="p-2">Netflix Subscription</td>
              <td className="p-2">Feb 28, 2004</td>
              <td className="p-2">$800</td>
              <td className="p-2 text-yellow-600">Refund</td>
              <td className="p-2">
                35331650540US
                <br />
                <span className="text-xs">2 New Street, Harrogate</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
