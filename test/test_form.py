from selenium import webdriver
from selenium.webdriver.chrome.service import Service
from selenium.webdriver.common.by import By
import time

service = Service("chromedriver.exe")

driver = webdriver.Chrome(service=service)

driver.get("file:///D:/DevOps/Student_feedback_DevOps/index.html")

driver.find_element(By.ID,"name").send_keys("Rahul Sharma")

driver.find_element(By.ID,"email").send_keys("rahul@gmail.com")

driver.find_element(By.ID,"mobile").send_keys("9876543210")

driver.find_element(By.ID,"department").send_keys("CSE")

driver.find_element(By.XPATH,"//input[@value='male']").click()

driver.find_element(By.ID,"feedback").send_keys(
"This subject is very useful for understanding devops concepts and practical implementation in real world"
)

driver.find_element(By.XPATH,"//button[text()='Submit']").click()

time.sleep(3)

print("Test Passed")

driver.quit()