"""
Data Processor Module
A Python module for processing and analyzing data
"""

import json
import csv
from typing import List, Dict, Any, Optional, Union
from datetime import datetime, date
import statistics
import re


class DataProcessor:
    """
    A class for processing and analyzing various types of data
    """
    
    def __init__(self):
        self.data = []
        self.processed_data = {}
    
    def load_json_data(self, file_path: str) -> bool:
        """
        Load data from a JSON file
        
        Args:
            file_path (str): Path to the JSON file
            
        Returns:
            bool: True if successful, False otherwise
            
        Raises:
            FileNotFoundError: If the file doesn't exist
            json.JSONDecodeError: If the file contains invalid JSON
        """
        try:
            with open(file_path, 'r', encoding='utf-8') as file:
                self.data = json.load(file)
            return True
        except FileNotFoundError:
            raise FileNotFoundError(f"File not found: {file_path}")
        except json.JSONDecodeError as e:
            raise json.JSONDecodeError(f"Invalid JSON in file: {e}")
    
    def load_csv_data(self, file_path: str, delimiter: str = ',') -> bool:
        """
        Load data from a CSV file
        
        Args:
            file_path (str): Path to the CSV file
            delimiter (str): CSV delimiter character
            
        Returns:
            bool: True if successful, False otherwise
            
        Raises:
            FileNotFoundError: If the file doesn't exist
        """
        try:
            with open(file_path, 'r', encoding='utf-8') as file:
                reader = csv.DictReader(file, delimiter=delimiter)
                self.data = list(reader)
            return True
        except FileNotFoundError:
            raise FileNotFoundError(f"File not found: {file_path}")
    
    def filter_data(self, filter_func) -> List[Dict[str, Any]]:
        """
        Filter data using a custom function
        
        Args:
            filter_func: Function that takes a data item and returns True/False
            
        Returns:
            List[Dict[str, Any]]: Filtered data
        """
        if not self.data:
            raise ValueError("No data loaded. Please load data first.")
        
        return list(filter(filter_func, self.data))
    
    def sort_data(self, key_func, reverse: bool = False) -> List[Dict[str, Any]]:
        """
        Sort data using a custom key function
        
        Args:
            key_func: Function that returns a value to sort by
            reverse (bool): Sort in descending order if True
            
        Returns:
            List[Dict[str, Any]]: Sorted data
        """
        if not self.data:
            raise ValueError("No data loaded. Please load data first.")
        
        return sorted(self.data, key=key_func, reverse=reverse)
    
    def calculate_statistics(self, field: str) -> Dict[str, Union[int, float]]:
        """
        Calculate basic statistics for a numeric field
        
        Args:
            field (str): Field name to calculate statistics for
            
        Returns:
            Dict[str, Union[int, float]]: Statistics including count, mean, median, etc.
            
        Raises:
            ValueError: If field is not numeric or doesn't exist
        """
        if not self.data:
            raise ValueError("No data loaded. Please load data first.")
        
        values = []
        for item in self.data:
            if field not in item:
                raise ValueError(f"Field '{field}' not found in data")
            
            try:
                value = float(item[field])
                values.append(value)
            except (ValueError, TypeError):
                raise ValueError(f"Field '{field}' contains non-numeric values")
        
        if not values:
            raise ValueError(f"No valid numeric values found in field '{field}'")
        
        return {
            'count': len(values),
            'sum': sum(values),
            'mean': statistics.mean(values),
            'median': statistics.median(values),
            'min': min(values),
            'max': max(values),
            'std_dev': statistics.stdev(values) if len(values) > 1 else 0
        }
    
    def group_by(self, group_field: str) -> Dict[str, List[Dict[str, Any]]]:
        """
        Group data by a specific field
        
        Args:
            group_field (str): Field name to group by
            
        Returns:
            Dict[str, List[Dict[str, Any]]]: Grouped data
            
        Raises:
            ValueError: If group field doesn't exist
        """
        if not self.data:
            raise ValueError("No data loaded. Please load data first.")
        
        if not self.data or group_field not in self.data[0]:
            raise ValueError(f"Group field '{group_field}' not found in data")
        
        grouped = {}
        for item in self.data:
            key = str(item[group_field])
            if key not in grouped:
                grouped[key] = []
            grouped[key].append(item)
        
        return grouped
    
    def validate_email(self, email: str) -> bool:
        """
        Validate email format using regex
        
        Args:
            email (str): Email address to validate
            
        Returns:
            bool: True if valid email format, False otherwise
        """
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return bool(re.match(pattern, email))
    
    def validate_phone(self, phone: str) -> bool:
        """
        Validate phone number format
        
        Args:
            phone (str): Phone number to validate
            
        Returns:
            bool: True if valid phone format, False otherwise
        """
        # Remove all non-digit characters
        digits_only = re.sub(r'\D', '', phone)
        
        # Check if it's a valid length (7-15 digits)
        return 7 <= len(digits_only) <= 15
    
    def parse_date(self, date_string: str, format_string: str = "%Y-%m-%d") -> Optional[date]:
        """
        Parse date string to date object
        
        Args:
            date_string (str): Date string to parse
            format_string (str): Expected date format
            
        Returns:
            Optional[date]: Parsed date object or None if invalid
        """
        try:
            return datetime.strptime(date_string, format_string).date()
        except ValueError:
            return None
    
    def clean_text(self, text: str) -> str:
        """
        Clean text by removing extra whitespace and special characters
        
        Args:
            text (str): Text to clean
            
        Returns:
            str: Cleaned text
        """
        if not isinstance(text, str):
            return ""
        
        # Remove extra whitespace
        cleaned = re.sub(r'\s+', ' ', text.strip())
        
        # Remove special characters (keep alphanumeric, spaces, and basic punctuation)
        cleaned = re.sub(r'[^\w\s.,!?-]', '', cleaned)
        
        return cleaned
    
    def extract_numbers(self, text: str) -> List[float]:
        """
        Extract all numbers from text
        
        Args:
            text (str): Text to extract numbers from
            
        Returns:
            List[float]: List of extracted numbers
        """
        if not isinstance(text, str):
            return []
        
        # Find all numbers (including decimals)
        numbers = re.findall(r'-?\d*\.?\d+', text)
        return [float(num) for num in numbers]
    
    def export_to_json(self, file_path: str, data: Optional[List[Dict[str, Any]]] = None) -> bool:
        """
        Export data to JSON file
        
        Args:
            file_path (str): Path to save the JSON file
            data (Optional[List[Dict[str, Any]]]): Data to export, uses self.data if None
            
        Returns:
            bool: True if successful, False otherwise
        """
        export_data = data if data is not None else self.data
        
        if not export_data:
            raise ValueError("No data to export")
        
        try:
            with open(file_path, 'w', encoding='utf-8') as file:
                json.dump(export_data, file, indent=2, default=str)
            return True
        except Exception as e:
            raise IOError(f"Failed to export data: {e}")
    
    def export_to_csv(self, file_path: str, data: Optional[List[Dict[str, Any]]] = None) -> bool:
        """
        Export data to CSV file
        
        Args:
            file_path (str): Path to save the CSV file
            data (Optional[List[Dict[str, Any]]]): Data to export, uses self.data if None
            
        Returns:
            bool: True if successful, False otherwise
        """
        export_data = data if data is not None else self.data
        
        if not export_data:
            raise ValueError("No data to export")
        
        try:
            with open(file_path, 'w', newline='', encoding='utf-8') as file:
                if export_data:
                    fieldnames = export_data[0].keys()
                    writer = csv.DictWriter(file, fieldnames=fieldnames)
                    writer.writeheader()
                    writer.writerows(export_data)
            return True
        except Exception as e:
            raise IOError(f"Failed to export data: {e}")
    
    def get_data_summary(self) -> Dict[str, Any]:
        """
        Get a summary of the loaded data
        
        Returns:
            Dict[str, Any]: Summary information
        """
        if not self.data:
            return {"error": "No data loaded"}
        
        summary = {
            "total_records": len(self.data),
            "fields": list(self.data[0].keys()) if self.data else [],
            "sample_record": self.data[0] if self.data else None
        }
        
        return summary


# Example usage and testing
if __name__ == "__main__":
    # Create sample data for testing
    sample_data = [
        {"id": 1, "name": "John Doe", "age": 30, "email": "john@example.com", "salary": 50000},
        {"id": 2, "name": "Jane Smith", "age": 25, "email": "jane@example.com", "salary": 60000},
        {"id": 3, "name": "Bob Johnson", "age": 35, "email": "bob@example.com", "salary": 45000}
    ]
    
    processor = DataProcessor()
    processor.data = sample_data
    
    # Test statistics calculation
    stats = processor.calculate_statistics("salary")
    print(f"Salary statistics: {stats}")
    
    # Test filtering
    filtered = processor.filter_data(lambda x: x["age"] > 25)
    print(f"People over 25: {len(filtered)}")
    
    # Test email validation
    print(f"Valid email: {processor.validate_email('test@example.com')}")
    print(f"Invalid email: {processor.validate_email('invalid-email')}") 