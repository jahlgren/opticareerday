# Imports
# --------------------------------------------------

import pandas as pd
import urllib.request
import re
import os
import shutil
import uuid
import codecs

# Config variables
# --------------------------------------------------

output_file = 'output.txt'

excel_file_name = '2027.xlsx'
excel_sheet_swedish = 'SVENSKA'
excel_sheet_finnish = 'FINSKA'

excel_row_skip = 4 # how many rows to skip (ex. header row)

excel_col_company_name = 0
excel_col_question = 1
excel_col_correct_answer = 2
excel_col_incorrect_answer1 = 3
excel_col_incorrect_answer2 = 4

# Main
# --------------------------------------------------

def main():
    print('\n- OptiCareer Day / Parse Excel Data -\n')
    
    try:
        print('Parsing excel file')
        questions = parse_excel_file(excel_file_name, excel_sheet_swedish, excel_sheet_finnish)

        sql_questions = get_questions_sql(questions)
        sql_answers = get_answers_sql(questions)

        # Write output file
        f = codecs.open(output_file, 'w', 'utf-8')
        f.write('### SQL Query for inserting Questions:\n\n' + sql_questions)
        f.write('\n\n### SQL Query for inserting Answers:\n\n' + sql_answers)
        f.close()

    except BaseException as error:
        print('ERROR: ', error)
    
    print('\n')

# Helper functions

def to_safe_quotes(value):
    return value.replace('"', '\\\\"').replace("'", "\\\\'")

def get_questions_sql(questions):
    sql = 'INSERT INTO question\n  (id, content, company)\nVALUES\n'
    for question in questions:
        sql += '(UNHEX(REPLACE("'+question.id+'", "-","")), \'{"sv":"'+to_safe_quotes(question.swedish)+'","fi":"'+to_safe_quotes(question.finnish)+'"}\', "'+question.company+'"),\n'
    return sql[:-2] + ';'

def get_answers_sql(questions):
    sql = 'INSERT INTO answer\n  (id, content, is_correct, question_id)\nVALUES\n'
    for question in questions:
        for answer in question.answers:
            sql += '(UNHEX(REPLACE("'+answer.id+'", "-","")), \'{"sv":"'+to_safe_quotes(answer.swedish)+'","fi":"'+to_safe_quotes(answer.finnish)+'"}\', '+str(answer.is_correct)+', UNHEX(REPLACE("'+question.id+'", "-",""))),\n'
    return sql[:-2] + ';'

def clear_folder(folder):
    shutil.rmtree(folder)
    os.mkdir(folder)

def parse_excel_file(file, sheet_swedish, sheet_finnish):
    try:
        data_swedish = pd.read_excel(file, sheet_name=sheet_swedish, index_col=None, skiprows=excel_row_skip, header=None)
        data_finnish = pd.read_excel(file, sheet_name=sheet_finnish, index_col=None, skiprows=excel_row_skip, header=None)
    except Exception as e:
        raise Exception(
            f"Could not read excel file '{file}', \n"
            f"sheets: '{sheet_swedish}', '{sheet_finnish}'. \n"
            f"Original error: {e}"
        )

    swedish_row_count = len(data_swedish)
    finnish_row_count = len(data_finnish)

    questions = []

    if(swedish_row_count is not finnish_row_count):
        raise Exception('Could not parse excel file: ' + file + ', mismatch in row count for sheets: ' + sheet_swedish + ' and ' + sheet_finnish)

    for row_index in range(0, swedish_row_count):
        questions.append(dataframe_to_question(row_index, data_swedish, data_finnish))

    return questions

def dataframe_to_question(row, data_swedish, data_finnish):
    return Question(
        str(data_swedish.iat[row, excel_col_company_name]),
        str(data_swedish.iat[row, excel_col_question]),
        str(data_finnish.iat[row, excel_col_question]),
        [
            Answer(
                str(data_swedish.iat[row, excel_col_correct_answer]),
                str(data_finnish.iat[row, excel_col_correct_answer]),
                True
            ),
            Answer(
                str(data_swedish.iat[row, excel_col_incorrect_answer1]),
                str(data_finnish.iat[row, excel_col_incorrect_answer1]),
                False
            ),
            Answer(
                str(data_swedish.iat[row, excel_col_incorrect_answer2]),
                str(data_finnish.iat[row, excel_col_incorrect_answer2]),
                False
            )
        ]
    )

def to_url_safe_name(name):
    return re.sub(
        '[^a-zA-Z_-]',
        '',
        name.lower()
            .replace(' ', '-')
            .replace('å', 'a')
            .replace('ä', 'a')
            .replace('ö', 'o')
    )

# Classes
# --------------------------------------------------

class Answer:
    def __init__(self, swedish, finnish, is_correct):
        self.id = str(uuid.uuid4())
        self.swedish = swedish
        self.finnish = finnish
        self.is_correct = is_correct

class Question:
    def __init__(self, company, swedish, finnish, answers):
        self.id = str(uuid.uuid4())
        self.company = company
        self.url_safe_company_name = to_url_safe_name(company)
        self.swedish = swedish
        self.finnish = finnish
        self.answers = answers
        
        # print(self.company + " ::: " + self.logo_download_logo_urlurl + "\n\n")

# Run application
# --------------------------------------------------

if __name__ == "__main__":
    main()
