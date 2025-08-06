import React, { useState, useEffect } from 'react';
import { useMsal } from '@azure/msal-react';
import { 
  FiInbox, 
  FiMail, 
  FiClock, 
  FiUser, 
  FiAlertCircle, 
  FiLoader,
  FiRefreshCw
} from 'react-icons/fi';
import { tokenRequest } from '../auth/msalConfig';

export const MailInbox = () => {
  const { instance, accounts } = useMsal();
  const [emails, setEmails] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
  const [refreshing, setRefreshing] = useState(false);

  const fetchEmails = async () => {
    if (accounts.length > 0) {
      setRefreshing(true);
      setError(null);
      
      try {
        // Get access token with mail permissions
        const tokenResponse = await instance.acquireTokenSilent({
          ...tokenRequest,
          account: accounts[0]
        });

        // Fixed API endpoint - using correct Graph API URL
        const response = await fetch('https://graph.microsoft.com/v1.0/me/messages?$top=50&$orderby=receivedDateTime desc', {
          headers: {
            'Authorization': `Bearer ${tokenResponse.accessToken}`
          }
        });

        if (!response.ok) {
          throw new Error(`Failed to fetch emails: ${response.status}`);
        }

        const data = await response.json();
        setEmails(data.value);
      } catch (err) {
        console.error("Error fetching emails:", err);
        setError(err.message);
        // If silent token acquisition fails, try interactive
        if (err instanceof InteractionRequiredAuthError) {
          await instance.acquireTokenPopup(tokenRequest);
          fetchEmails(); // Retry after getting new token
        }
      } finally {
        setLoading(false);
        setRefreshing(false);
      }
    }
  };

  useEffect(() => {
    setLoading(true);
    fetchEmails();
  }, [instance, accounts]);

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString();
  };

  return (
    <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
      <div className="flex items-center mb-6">
        <FiInbox className="text-blue-500 text-3xl mr-3" />
        <h1 className="text-2xl font-bold text-gray-800">Mail Inbox</h1>
        <button 
          onClick={fetchEmails}  // Fixed typo in function name
          disabled={refreshing}
          className="ml-auto flex items-center bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded-md transition-colors"
        >
          {refreshing ? (
            <FiLoader className="animate-spin mr-2" />  // Fixed typo in animate-spin
          ) : (
            <FiRefreshCw className="mr-2" />
          )}
          Refresh
        </button>
      </div>
      
      {loading && !refreshing && (
        <div className="flex items-center justify-center p-8">
          <FiLoader className="animate-spin text-blue-500 text-2xl mr-3" />
          <span className="text-gray-600">Loading emails...</span>
        </div>
      )}
      
      {error && (
        <div className="flex items-center bg-red-100 border-l-4 border-red-500 text-red-700 p-4 mb-6 rounded">
          <FiAlertCircle className="text-xl mr-3" />
          <span>Error: {error}</span>
        </div>
      )}
      
      <div className="bg-white rounded-lg shadow overflow-hidden">
        {emails.length > 0 ? (
          <ul className="divide-y divide-gray-200">
            {emails.map((email) => (
              <li key={email.id} className="hover:bg-gray-50 transition-colors">
                <div className="px-6 py-4">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-medium text-gray-900 flex items-center">
                      <FiMail className="text-blue-400 mr-2" />
                      {email.subject || '(No subject)'}
                    </h3>
                    <div className="flex items-center text-sm text-gray-500">
                      <FiClock className="mr-1" />
                      <span>{formatDate(email.receivedDateTime)}</span>
                    </div>
                  </div>
                  <div className="flex items-center text-sm text-gray-600 mb-2">
                    <FiUser className="mr-2 text-gray-400" />
                    <span>From: {email.from?.emailAddress?.name || email.from?.emailAddress?.address || 'Unknown sender'}</span>
                  </div>
                  <p className="text-sm text-gray-600 line-clamp-2">
                    {email.bodyPreview || 'No preview available'}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        ) : (
          !loading && (
            <div className="text-center py-12 text-gray-500">
              <FiInbox className="mx-auto text-4xl mb-4 text-gray-300" />
              <p>No emails found in your inbox</p>
            </div>
          )
        )}
      </div>
      
      {emails.length > 0 && (
        <div className="mt-4 text-sm text-gray-500 text-center">
          Showing {emails.length} most recent emails
        </div>
      )}
    </div>
  );
};