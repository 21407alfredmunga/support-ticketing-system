from flask import Flask, request, jsonify
from flask_cors import CORS
from datetime import datetime

app = Flask(__name__)
CORS(app, origins=['http://localhost:3000'])

# Mock data for tickets
mock_tickets = [
    {
        'id': '#TKT-12345',
        'subject': 'Login button not working on Safari',
        'customer': 'Jane Cooper',
        'agent': 'Alex Johnson',
        'status': 'Open',
        'priority': 'High',
        'lastUpdated': '2 hours ago'
    },
    {
        'id': '#TKT-12346',
        'subject': 'Billing inquiry for invoice #INV-082',
        'customer': 'Cody Fisher',
        'agent': 'Maria Garcia',
        'status': 'Pending',
        'priority': 'Medium',
        'lastUpdated': '8 hours ago'
    },
    {
        'id': '#TKT-12347',
        'subject': 'Feature request: Dark mode',
        'customer': 'Kristin Watson',
        'agent': 'Alex Johnson',
        'status': 'Closed',
        'priority': 'Low',
        'lastUpdated': 'Yesterday'
    },
    {
        'id': '#TKT-12348',
        'subject': 'Cannot reset my password',
        'customer': 'Robert Fox',
        'agent': 'Support Bot',
        'status': 'Open',
        'priority': 'High',
        'lastUpdated': '1 day ago'
    },
    {
        'id': '#TKT-12349',
        'subject': 'Question about API rate limits',
        'customer': 'Annette Black',
        'agent': 'Maria Garcia',
        'status': 'Closed',
        'priority': 'Medium',
        'lastUpdated': '3 days ago'
    }
]

@app.route('/api/tickets', methods=['GET'])
def get_tickets():
    """
    GET endpoint to retrieve all tickets
    """
    print("GET /api/tickets - Fetching all tickets")
    return jsonify(mock_tickets), 200

@app.route('/api/tickets', methods=['POST'])
def create_ticket():
    """
    POST endpoint to create a new ticket
    """
    try:
        data = request.get_json()
        
        # Log the received data
        print("\n" + "="*50)
        print("POST /api/tickets - New ticket received")
        print("="*50)
        print(f"Customer Name: {data.get('customerName')}")
        print(f"Customer Email: {data.get('customerEmail')}")
        print(f"Issue Type: {data.get('issueType')}")
        print(f"Priority Level: {data.get('priorityLevel')}")
        print(f"Issue Description: {data.get('issueDescription')}")
        print(f"File Name: {data.get('fileName', 'No file attached')}")
        print(f"Timestamp: {data.get('timestamp')}")
        print("="*50 + "\n")
        
        # Create a new ticket ID
        new_ticket_id = f"#TKT-{12350 + len(mock_tickets)}"
        
        # Create new ticket object
        new_ticket = {
            'id': new_ticket_id,
            'subject': f"{data.get('issueType')} - {data.get('customerName')}",
            'customer': data.get('customerName'),
            'agent': 'Unassigned',
            'status': 'Open',
            'priority': data.get('priorityLevel'),
            'lastUpdated': 'Just now'
        }
        
        # Add to mock tickets
        mock_tickets.insert(0, new_ticket)
        
        return jsonify({
            'message': 'Ticket created successfully',
            'ticket': new_ticket
        }), 201
        
    except Exception as e:
        print(f"Error creating ticket: {str(e)}")
        return jsonify({'error': 'Failed to create ticket'}), 500

@app.route('/', methods=['GET'])
def home():
    """
    Root endpoint
    """
    return jsonify({
        'message': 'Support Ticketing System API',
        'version': '1.0',
        'endpoints': {
            'GET /api/tickets': 'Get all tickets',
            'POST /api/tickets': 'Create a new ticket'
        }
    }), 200

if __name__ == '__main__':
    print("\n" + "="*50)
    print("Flask Server Starting...")
    print("Server running on http://127.0.0.1:5000")
    print("CORS enabled for http://localhost:3000")
    print("="*50 + "\n")
    app.run(debug=True, host='127.0.0.1', port=5000)
